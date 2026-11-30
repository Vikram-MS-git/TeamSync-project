// frontend/src/components/CalendarView.jsx
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, CheckCircle2 } from "lucide-react";
import UserAvatar from "./UserAvatar.jsx";
import { useTasksActions } from "../context/TasksContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function parseTaskDate(dueDateStr) {
  if (!dueDateStr || dueDateStr === "No date") return null;
  const d = new Date(dueDateStr);
  return isNaN(d.getTime()) ? null : d;
}

export default function CalendarView({ tasks = [], board, onOpenTask, isOwner, currentUserId, members = [] }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { updateTask } = useTasksActions();
  const showToast = useToast();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString("default", { month: "long" });

  const { calendarCells, currentMonthTasksCount } = useMemo(() => {
    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const cells = [];

    // Leading days from previous month
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const dayNum = prevMonthDays - i;
      const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
      cells.push({ day: dayNum, isCurrentMonth: false, dateStr, tasks: [] });
    }

    // Days in current month
    let currentTasks = 0;
    for (let d = 1; d <= totalDaysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const dayTasks = tasks.filter((t) => {
        const td = parseTaskDate(t.dueDate);
        if (!td) return false;
        return (
          td.getFullYear() === year &&
          td.getMonth() === month &&
          td.getDate() === d
        );
      });
      currentTasks += dayTasks.length;
      cells.push({ day: d, isCurrentMonth: true, dateStr, tasks: dayTasks });
    }

    // Trailing days from next month to complete 5 or 6 rows (multiple of 7)
    const remaining = (7 - (cells.length % 7)) % 7;
    for (let j = 1; j <= remaining; j++) {
      const dateStr = `${year}-${String(month + 2).padStart(2, "0")}-${String(j).padStart(2, "0")}`;
      cells.push({ day: j, isCurrentMonth: false, dateStr, tasks: [] });
    }

    return { calendarCells: cells, currentMonthTasksCount: currentTasks };
  }, [year, month, tasks]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData("text/task-id", String(taskId));
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDropOnDate = async (e, targetDateStr) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("text/task-id");
    if (!taskId) return;

    const task = tasks.find((t) => String(t.id) === String(taskId));
    if (!task) return;

    if (!isOwner && task.assigneeId !== currentUserId) {
      showToast("Only the task assignee or board owner can reschedule this task", "error");
      return;
    }

    try {
      await updateTask(task.id, {
        dueDate: targetDateStr,
        version: task.version,
      });
      showToast(`Rescheduled "${task.title}" to ${targetDateStr}`, "success");
    } catch (err) {
      showToast(err.message || "Failed to reschedule task", "error");
    }
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div
      className="calendar-view"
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
      {/* Calendar Top Toolbar */}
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
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: "rgba(139, 111, 242, 0.15)",
              border: "1px solid rgba(139, 111, 242, 0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#a78bfa",
            }}
          >
            <CalendarIcon size={20} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#ffffff" }}>
              {monthName} {year}
            </h2>
            <p style={{ margin: 0, fontSize: 12, color: "#94a3b8" }}>
              {currentMonthTasksCount} tasks scheduled for this month · Drag cards to reschedule
            </p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            type="button"
            onClick={handleToday}
            style={{
              padding: "6px 14px",
              background: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: 8,
              color: "#e2e8f0",
              fontSize: 12.5,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Today
          </button>

          <button
            type="button"
            onClick={handlePrevMonth}
            aria-label="Previous Month"
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              background: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              color: "#e2e8f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <ChevronLeft size={16} />
          </button>

          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Next Month"
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              background: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              color: "#e2e8f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Weekday Header */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 6,
          textAlign: "center",
          marginBottom: 8,
          fontSize: 12,
          fontWeight: 700,
          color: "#94a3b8",
        }}
      >
        {WEEKDAYS.map((w) => (
          <div key={w} style={{ padding: "6px 0" }}>
            {w}
          </div>
        ))}
      </div>

      {/* Month Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 6,
        }}
      >
        {calendarCells.map((cell, idx) => {
          const isToday = cell.dateStr === todayStr;

          return (
            <div
              key={idx}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDropOnDate(e, cell.dateStr)}
              style={{
                minHeight: 105,
                background: cell.isCurrentMonth
                  ? isToday
                    ? "rgba(139, 111, 242, 0.08)"
                    : "rgba(255, 255, 255, 0.03)"
                  : "rgba(0, 0, 0, 0.2)",
                border: isToday
                  ? "1px solid rgba(139, 111, 242, 0.6)"
                  : "1px solid rgba(255, 255, 255, 0.06)",
                borderRadius: 10,
                padding: "8px 6px",
                display: "flex",
                flexDirection: "column",
                transition: "background 0.15s ease",
              }}
            >
              {/* Day Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: isToday ? 800 : 600,
                    color: isToday ? "#a78bfa" : cell.isCurrentMonth ? "#cbd5e1" : "#475569",
                    background: isToday ? "rgba(139, 111, 242, 0.2)" : "transparent",
                    padding: isToday ? "1px 6px" : "0",
                    borderRadius: 6,
                  }}
                >
                  {cell.day}
                </span>

                {cell.tasks.length > 0 && (
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: "#38bdf8",
                      background: "rgba(56, 189, 248, 0.15)",
                      padding: "1px 5px",
                      borderRadius: 10,
                    }}
                  >
                    {cell.tasks.length}
                  </span>
                )}
              </div>

              {/* Task Items in Day Cell */}
              <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
                {cell.tasks.map((task) => {
                  const member = members.find((m) => m.id === task.assigneeId || m.name === task.assignee);
                  const isDone = String(task.columnId).includes("done") || task.columnTitle?.toLowerCase() === "done";

                  return (
                    <motion.div
                      key={task.id}
                      draggable={isOwner || task.assigneeId === currentUserId}
                      onDragStart={(e) => handleDragStart(e, task.id)}
                      onClick={() => onOpenTask?.(task.id)}
                      whileHover={{ scale: 1.02 }}
                      style={{
                        background: isDone ? "rgba(16, 185, 129, 0.15)" : "rgba(139, 111, 242, 0.2)",
                        border: isDone ? "1px solid rgba(16, 185, 129, 0.4)" : "1px solid rgba(139, 111, 242, 0.35)",
                        borderRadius: 6,
                        padding: "4px 6px",
                        cursor: "pointer",
                        fontSize: 11,
                        color: "#f8fafc",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 4,
                      }}
                      title={`${task.title} (Assigned to ${task.assignee || "Member"})`}
                    >
                      <span
                        style={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          fontWeight: 500,
                        }}
                      >
                        {task.title}
                      </span>
                      <UserAvatar user={member} name={task.assignee} size={16} />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
