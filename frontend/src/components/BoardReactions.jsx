// frontend/src/components/BoardReactions.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, SmilePlus } from "lucide-react";
import { useSocket } from "../context/SocketContext";
import { useAuth } from "../context/AuthContext";

const AVAILABLE_EMOJIS = ["🎉", "🚀", "🔥", "❤️", "👏", "💡", "⚡"];

export default function BoardReactions({ boardId }) {
  const { socket } = useSocket() || {};
  const { user } = useAuth() || {};
  const [isOpen, setIsOpen] = useState(false);
  const [activeBursts, setActiveBursts] = useState([]);

  useEffect(() => {
    if (!socket || !boardId) return;

    const handleReaction = (data) => {
      const id = data.id || Math.random().toString(36).substring(2, 9);
      const randomOffsetX = (Math.random() - 0.5) * 160;

      setActiveBursts((prev) => [
        ...prev.slice(-25), // keep max 25 concurrent
        {
          id,
          emoji: data.emoji,
          userName: data.userName || "Teammate",
          isSelf: data.userId === user?.id,
          offsetX: randomOffsetX,
          targetY: -140 - Math.random() * 80,
          rotateFrom: (Math.random() - 0.5) * 20,
          rotateTo: (Math.random() - 0.5) * 40,
        },
      ]);

      setTimeout(() => {
        setActiveBursts((prev) => prev.filter((item) => item.id !== id));
      }, 2600);
    };

    socket.on("reaction:burst", handleReaction);
    return () => {
      socket.off("reaction:burst", handleReaction);
    };
  }, [socket, boardId, user?.id]);

  const sendReaction = (emoji) => {
    if (!socket || !boardId) return;
    socket.emit("reaction:send", {
      boardId,
      emoji,
      userName: user?.name || "Teammate",
    });
  };

  return (
    <>
      {/* Floating Emoji Particles Layer */}
      <div
        style={{
          position: "fixed",
          bottom: 80,
          right: 36,
          pointerEvents: "none",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <AnimatePresence>
          {activeBursts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10, scale: 0.5, x: item.offsetX }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: item.targetY,
                scale: [0.5, 1.4, 1.2, 0.9],
                rotate: [item.rotateFrom, item.rotateTo],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.2, ease: "easeOut" }}
              style={{
                position: "absolute",
                fontSize: 28,
                filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.4))",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <span>{item.emoji}</span>
              <span
                style={{
                  fontSize: 10,
                  color: "#cbd5e1",
                  background: "rgba(15, 23, 42, 0.85)",
                  padding: "1px 6px",
                  borderRadius: 8,
                  whiteSpace: "nowrap",
                  marginTop: -2,
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                }}
              >
                {item.isSelf ? "You" : item.userName}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Floating Reaction Pill Trigger */}
      <div
        style={{
          position: "fixed",
          bottom: 24,
          right: 28,
          zIndex: 900,
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.85, x: 20 }}
              transition={{ duration: 0.18 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: "rgba(15, 23, 42, 0.9)",
                backdropFilter: "blur(16px)",
                padding: "6px 10px",
                borderRadius: 24,
                border: "1px solid rgba(255, 255, 255, 0.15)",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
              }}
            >
              {AVAILABLE_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => sendReaction(emoji)}
                  title={`React ${emoji}`}
                  style={{
                    background: "transparent",
                    border: "none",
                    fontSize: 20,
                    cursor: "pointer",
                    padding: "4px 6px",
                    borderRadius: 12,
                    transition: "transform 0.15s ease, background 0.15s ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.35)";
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  {emoji}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          title="Team Reactions"
          style={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            background: isOpen
              ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
              : "rgba(30, 41, 59, 0.9)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4)",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          {isOpen ? <Sparkles size={18} /> : <SmilePlus size={18} />}
        </button>
      </div>
    </>
  );
}
