// frontend/src/components/LiveCollaborativeCursors.jsx
import { useEffect, useState, useRef } from "react";
import { useSocket } from "../context/SocketContext";
import { useAuth } from "../context/AuthContext";

const USER_COLORS = [
  "#8b5cf6", // Purple
  "#06b6d4", // Cyan
  "#10b981", // Emerald
  "#f59e0b", // Amber
  "#ec4899", // Pink
  "#3b82f6", // Blue
  "#f97316", // Orange
];

function getUserColor(userId = "") {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    hash = (hash << 5) - hash + userId.charCodeAt(i);
  }
  return USER_COLORS[Math.abs(hash) % USER_COLORS.length];
}

export default function LiveCollaborativeCursors({ boardId, containerRef, enabled = true }) {
  const { socket } = useSocket() || {};
  const { user } = useAuth() || {};
  const [remoteCursors, setRemoteCursors] = useState({});
  const lastEmitRef = useRef(0);

  useEffect(() => {
    if (!socket || !enabled || !boardId) return;

    const handleCursorUpdate = (data) => {
      if (data?.boardId !== boardId || data?.userId === user?.id) return;
      setRemoteCursors((prev) => ({
        ...prev,
        [data.userId]: {
          x: data.x,
          y: data.y,
          userName: data.userName || "Teammate",
          color: getUserColor(data.userId),
          lastActive: Date.now(),
        },
      }));
    };

    const handleCursorRemove = ({ userId }) => {
      setRemoteCursors((prev) => {
        const next = { ...prev };
        delete next[userId];
        return next;
      });
    };

    socket.on("cursor:update", handleCursorUpdate);
    socket.on("cursor:remove", handleCursorRemove);

    // Auto-remove cursors that stopped moving after 6 seconds
    const cleanupInterval = setInterval(() => {
      const cutoff = Date.now() - 6000;
      setRemoteCursors((prev) => {
        let changed = false;
        const next = {};
        for (const [uid, cursor] of Object.entries(prev)) {
          if (cursor.lastActive >= cutoff) {
            next[uid] = cursor;
          } else {
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    }, 2000);

    return () => {
      socket.off("cursor:update", handleCursorUpdate);
      socket.off("cursor:remove", handleCursorRemove);
      clearInterval(cleanupInterval);
    };
  }, [socket, enabled, boardId, user?.id]);

  useEffect(() => {
    if (!socket || !enabled || !boardId) return;

    const targetEl = containerRef?.current || window;

    const handleMouseMove = (e) => {
      const now = Date.now();
      if (now - lastEmitRef.current < 35) return; // ~30 fps throttle
      lastEmitRef.current = now;

      let x = e.clientX;
      let y = e.clientY;

      if (containerRef?.current) {
        const rect = containerRef.current.getBoundingClientRect();
        x = e.clientX - rect.left;
        y = e.clientY - rect.top;
      }

      socket.emit("cursor:move", {
        boardId,
        x,
        y,
        userName: user?.name || "Member",
      });
    };

    const handleMouseLeave = () => {
      socket.emit("cursor:leave", { boardId });
    };

    targetEl.addEventListener("mousemove", handleMouseMove);
    targetEl.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      targetEl.removeEventListener("mousemove", handleMouseMove);
      targetEl.removeEventListener("mouseleave", handleMouseLeave);
      socket.emit("cursor:leave", { boardId });
    };
  }, [socket, enabled, boardId, user?.name, containerRef]);

  if (!enabled) return null;

  return (
    <div
      className="live-cursors-layer"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 900,
        overflow: "hidden",
      }}
    >
      {Object.entries(remoteCursors).map(([uid, cursor]) => {
        return (
          <div
            key={uid}
            style={{
              position: "absolute",
              left: cursor.x,
              top: cursor.y,
              transform: "translate(0, 0)",
              transition: "left 0.08s cubic-bezier(0.2, 0, 0.2, 1), top 0.08s cubic-bezier(0.2, 0, 0.2, 1)",
              display: "flex",
              alignItems: "flex-start",
              pointerEvents: "none",
            }}
          >
            {/* SVG Cursor Pointer */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill={cursor.color}
              stroke="#ffffff"
              strokeWidth="1.5"
              style={{
                filter: `drop-shadow(0 2px 6px ${cursor.color}88)`,
                transform: "rotate(-15deg)",
              }}
            >
              <polygon points="3,3 21,11 13,13 11,21" />
            </svg>

            {/* Name Tag Badge */}
            <div
              style={{
                marginLeft: 4,
                marginTop: 14,
                background: cursor.color,
                color: "#ffffff",
                fontSize: 11,
                fontWeight: 700,
                padding: "2px 8px",
                borderRadius: 12,
                whiteSpace: "nowrap",
                boxShadow: "0 2px 8px rgba(0,0,0,0.45)",
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <span>{cursor.userName}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
