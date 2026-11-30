// frontend/src/components/TimelineGanttView.jsx
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Clock, CheckCircle2, AlertTriangle, Layers, User } from "lucide-react";
import UserAvatar from "./UserAvatar.jsx";

const SPRINT_DAYS = Array.from({ length: 14 }, (_, i) => `D${i + 1}`);

function getTaskDuration(task, index) {
  // Compute deterministic or parsed sprint position
  const isDone = String(task.columnId).includes("done") || task.columnTitle?.toLowerCase() === "done";
  const isInProgress = String(task.columnId).includes("doing") || String(task.columnId).includes("progress");

  let startDay = (index * 2) % 10 + 1;
  let duration = Math.min(5, Math.max(2, (task.title.length % 4) + 2));

  if (isDone) {
    startDay = Math.min(startDay, 4);
    duration = 3;
  } else if (isInProgress) {
    startDay = Math.max(3, startDay);
  }

  const endDay = Math.min(14, startDay + duration);
  return { startDay, endDay, isDone, isInProgress };
}

export default function TimelineGanttView({ tasks = [], board, onOpenTask, members = [] }) {
  const [filter, setFilter] = useState("all"); // "all" | "inProgress" | "done"

  const filteredTasks = useMemo(() => {
    if (filter === "done") {
      return tasks.filter((t) => String(t.columnId).includes("done") || t.columnTitle?.toLowerCase() === "done");
    }
    if (filter === "inProgress") {
      return tasks.filter((t) => String(t.columnId).includes("doing") || String(t.columnId).includes("progress"));
    }
    return tasks;
  }, [tasks, filter]);

  return (
    <div
      className="timeline-gantt-view"
      style={{
        background: "rgba(15, 20, 32, 0.75)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: 18,
        padding: 24,
        marginTop: 12,
        color: "#f1f5f9",
      }}
    >
      {/* Top Toolbar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
          marginBottom: 20,
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          paddingBottom: 16,
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#ffffff", display: "flex", alignItems: "center", gap: 8 }}>
            <span>⏱️</span>
            Sprint Roadmap &amp; Gantt Timeline
          </h2>
          <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#94a3b8" }}>
            Horizontal multi-task execution schedule across 14-day sprint velocity window.
          </p>
        </div>

        {/* Filter Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: "rgba(255, 255, 255, 0.04)",
            padding: 4,
            borderRadius: 10,
            border: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          <button
            type="button"
            onClick={() => setFilter("all")}
            style={{
              padding: "5px 12px",
              background: filter === "all" ? "rgba(139, 111, 242, 0.25)" : "transparent",
              color: filter === "all" ? "#c084fc" : "#94a3b8",
              border: filter === "all" ? "1px solid rgba(139, 111, 242, 0.4)" : "1px solid transparent",
              borderRadius: 6,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            All Tasks ({tasks.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("inProgress")}
            style={{
              padding: "5px 12px",
              background: filter === "inProgress" ? "rgba(56, 189, 248, 0.2)" : "transparent",
              color: filter === "inProgress" ? "#38bdf8" : "#94a3b8",
              border: filter === "inProgress" ? "1px solid rgba(56, 189, 248, 0.4)" : "1px solid transparent",
              borderRadius: 6,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            In Progress
          </button>
          <button
            type="button"
            onClick={() => setFilter("done")}
            style={{
              padding: "5px 12px",
              background: filter === "done" ? "rgba(16, 185, 129, 0.2)" : "transparent",
              color: filter === "done" ? "#34d399" : "#94a3b8",
              border: filter === "done" ? "1px solid rgba(16, 185, 129, 0.4)" : "1px solid transparent",
              borderRadius: 6,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Gantt Timeline Table Container */}
      <div style={{ overflowX: "auto" }}>
        <div style={{ minWidth: 780 }}>
          {/* Header Row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "240px repeat(14, 1fr)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              paddingBottom: 8,
              fontSize: 11,
              fontWeight: 700,
              color: "#94a3b8",
              textAlign: "center",
            }}
          >
            <div style={{ textAlign: "left", paddingLeft: 8 }}>Task &amp; Assignee</div>
            {SPRINT_DAYS.map((d, i) => (
              <div key={d} style={{ color: i === 6 ? "#38bdf8" : undefined }}>
                {d}
              </div>
            ))}
          </div>

          {/* Task Rows */}
          {filteredTasks.length === 0 ? (
            <div style={{ padding: "32px 0", textAlign: "center", color: "#94a3b8", fontSize: 13 }}>
              No tasks match the active filter.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
              {filteredTasks.map((task, idx) => {
                const { startDay, endDay, isDone, isInProgress } = getTaskDuration(task, idx);
                const member = members.find((m) => m.id === task.assigneeId || m.name === task.assignee);

                // Grid position calculation
                const colStart = startDay; // 1 to 14
                const colSpan = Math.max(1, endDay - startDay);

                const barColor = isDone
                  ? "linear-gradient(90deg, #10b981 0%, #059669 100%)"
                  : isInProgress
                  ? "linear-gradient(90deg, #38bdf8 0%, #0284c7 100%)"
                  : "linear-gradient(90deg, #8b5cf6 0%, #6d28d9 100%)";

                return (
                  <div
                    key={task.id}
                    onClick={() => onOpenTask?.(task.id)}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "240px repeat(14, 1fr)",
                      alignItems: "center",
                      background: "rgba(255, 255, 255, 0.02)",
                      borderRadius: 8,
                      padding: "6px 0",
                      cursor: "pointer",
                      border: "1px solid rgba(255, 255, 255, 0.04)",
                      transition: "background 0.15s ease",
                    }}
                  >
                    {/* Left Column: Task Info */}
                    <div style={{ display: "flex", alignItems: "center", gap: 8, paddingLeft: 8, paddingRight: 10 }}>
                      <UserAvatar user={member} name={task.assignee} size={22} />
                      <div style={{ overflow: "hidden" }}>
                        <div
                          style={{
                            fontSize: 12,
                            fontWeight: 600,
                            color: "#f8fafc",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {task.title}
                        </div>
                        <div style={{ fontSize: 10, color: "#94a3b8" }}>
                          {task.dueDate ? `Due: ${task.dueDate}` : "Sprint Backlog"}
                        </div>
                      </div>
                    </div>

                    {/* 14 Day Grid Track */}
                    <div
                      style={{
                        gridColumn: "2 / span 14",
                        display: "grid",
                        gridTemplateColumns: "repeat(14, 1fr)",
                        height: 28,
                        alignItems: "center",
                        paddingRight: 6,
                        position: "relative",
                      }}
                    >
                      {/* Grid background lines */}
                      {SPRINT_DAYS.map((_, i) => (
                        <div
                          key={i}
                          style={{
                            height: "100%",
                            borderRight: "1px dashed rgba(255, 255, 255, 0.04)",
                          }}
                        />
                      ))}

                      {/* Timeline Bar */}
                      <motion.div
                        initial={{ opacity: 0, scaleX: 0.8 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={{ duration: 0.25 }}
                        style={{
                          gridColumn: `${colStart} / span ${colSpan}`,
                          background: barColor,
                          borderRadius: 6,
                          height: 20,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "0 8px",
                          boxShadow: isDone
                            ? "0 2px 8px rgba(16, 185, 129, 0.35)"
                            : isInProgress
                            ? "0 2px 8px rgba(56, 189, 248, 0.35)"
                            : "0 2px 8px rgba(139, 92, 246, 0.35)",
                          zIndex: 1,
                        }}
                      >
                        <span style={{ fontSize: 10, fontWeight: 700, color: "#ffffff", whiteSpace: "nowrap" }}>
                          {isDone ? "✓ Done" : isInProgress ? "Active" : "To Do"}
                        </span>
                        <span style={{ fontSize: 9.5, opacity: 0.9, color: "#ffffff" }}>
                          {colSpan}d
                        </span>
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
