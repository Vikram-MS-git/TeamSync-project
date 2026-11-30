// frontend/src/components/StandupReportModal.jsx
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Copy,
  Check,
  Send,
  Download,
  X,
  Share2,
  Calendar,
  Layers,
  Sparkles,
} from "lucide-react";
import { useSocket } from "../context/SocketContext";
import { useToast } from "../context/ToastContext";

export default function StandupReportModal({ isOpen, onClose, board, tasks = [], members = [] }) {
  const [format, setFormat] = useState("markdown"); // "markdown" | "email" | "retro"
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const { socket } = useSocket() || {};
  const showToast = useToast();

  const reportData = useMemo(() => {
    const total = tasks.length;
    const doneTasks = tasks.filter(
      (t) => String(t.columnId).includes("done") || t.columnTitle?.toLowerCase() === "done"
    );
    const inProgressTasks = tasks.filter(
      (t) =>
        String(t.columnId).includes("doing") ||
        String(t.columnId).includes("progress") ||
        t.columnTitle?.toLowerCase() === "doing"
    );
    const todoTasks = tasks.filter(
      (t) =>
        !doneTasks.includes(t) && !inProgressTasks.includes(t)
    );

    const now = new Date();
    const overdueTasks = tasks.filter((t) => {
      if (!t.dueDate) return false;
      const isDone = doneTasks.includes(t);
      return !isDone && new Date(t.dueDate) < now;
    });

    const completionPct = total > 0 ? Math.round((doneTasks.length / total) * 100) : 0;
    const dateFormatted = new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "short",
      day: "numeric",
    });

    return {
      dateFormatted,
      total,
      doneTasks,
      inProgressTasks,
      todoTasks,
      overdueTasks,
      completionPct,
    };
  }, [tasks]);

  // Formatted outputs
  const generatedText = useMemo(() => {
    const { dateFormatted, doneTasks, inProgressTasks, overdueTasks, completionPct, total } = reportData;

    if (format === "markdown") {
      return `📅 **TeamSync Daily Standup Report — ${board?.name || "Project"}**
*Date: ${dateFormatted} | Progress: ${completionPct}% (${doneTasks.length}/${total} Done)*

✅ **Completed / Done Yesterday:**
${doneTasks.length > 0 ? doneTasks.map((t) => `• ${t.title} (@${t.assignee || "Team"})`).join("\n") : "• None recently completed"}

⚡ **In Progress Today:**
${inProgressTasks.length > 0 ? inProgressTasks.map((t) => `• ${t.title} (@${t.assignee || "Unassigned"}${t.dueDate ? ` - Due: ${t.dueDate}` : ""})`).join("\n") : "• No tasks currently marked In Progress"}

⚠️ **Blockers & Overdue Risks:**
${overdueTasks.length > 0 ? overdueTasks.map((t) => `• ⚠️ ${t.title} (Overdue! Due: ${t.dueDate}, Assignee: @${t.assignee || "None"})`).join("\n") : "• No blockers or overdue items. Sprint is on track! 🚀"}

---
*Generated automatically via TeamSync Agile Hub*`;
    }

    if (format === "email") {
      return `Subject: [Sprint Update] ${board?.name || "Project"} Status Report - ${dateFormatted}

Hi Team,

Here is our daily sprint sync summary for ${board?.name || "our project"}:

Executive Summary:
- Sprint Health: ${completionPct}% completed
- Total Tasks: ${total} (${doneTasks.length} Done, ${inProgressTasks.length} Active, ${overdueTasks.length} Overdue)

1. Key Accomplishments:
${doneTasks.length > 0 ? doneTasks.map((t) => `   - ${t.title} (by ${t.assignee || "Team"})`).join("\n") : "   - None today"}

2. Current Active Work:
${inProgressTasks.length > 0 ? inProgressTasks.map((t) => `   - ${t.title} (${t.assignee || "Unassigned"})`).join("\n") : "   - Standby"}

3. Risks & Blockers:
${overdueTasks.length > 0 ? overdueTasks.map((t) => `   - [HIGH RISK] ${t.title} is overdue since ${t.dueDate}`).join("\n") : "   - None! Velocity is healthy."}

Please reach out if you have any questions or capacity adjustments.

Best regards,
TeamSync Automated Reporting Engine`;
    }

    // "retro"
    return `### 🔄 Agile Sprint Retrospective: ${board?.name || "Sprint"} (${dateFormatted})

🌟 **What Went Well (Wins):**
- Completed ${doneTasks.length} sprint milestone tasks (${completionPct}% completion rate).
${doneTasks.slice(0, 3).map((t) => `- Successfully delivered "${t.title}"`).join("\n")}

🤔 **What Needs Attention (Bottlenecks):**
${overdueTasks.length > 0 ? overdueTasks.map((t) => `- "${t.title}" missed target milestone date (${t.dueDate}).`).join("\n") : "- Workload distribution needs periodic balancing across team members."}

🚀 **Action Items for Next Sprint:**
1. Re-estimate remaining ${reportData.todoTasks.length} backlog items.
2. Focus on closing active ${inProgressTasks.length} in-progress items before picking up new tasks.
3. Leverage TeamSync Smart Task Assignment to prevent uneven member workload.`;
  }, [format, reportData, board?.name]);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    showToast("Standup report copied to clipboard!", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generatedText], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Standup-${(board?.name || "Board").replace(/\s+/g, "_")}-${new Date().toISOString().slice(0, 10)}.md`;
    link.click();
    URL.revokeObjectURL(url);
    showToast("Standup report downloaded as .md file!", "success");
  };

  const handleShareToChat = () => {
    if (!socket || !board?.id) {
      showToast("Real-time chat socket not connected", "error");
      return;
    }
    socket.emit("chat:message", {
      boardId: board.id,
      message: `📋 **Automated Daily Standup Report:**\n\n${generatedText}`,
    });
    setShared(true);
    showToast("Posted standup directly to Team Chat!", "success");
    setTimeout(() => setShared(false), 3000);
  };

  if (!isOpen) return null;

  return (
    <>
      <motion.div
        className="bp2-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ zIndex: 1300 }}
      />
      <div
        className="bp2-modal"
        role="dialog"
        aria-modal="true"
        style={{ zIndex: 1301, maxWidth: 780, width: "95vw", padding: 16 }}
      >
        <motion.div
          className="bp2-modal__card"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.22 }}
          style={{
            background: "linear-gradient(150deg, #101628, #0a0e1a)",
            border: "1px solid rgba(59, 130, 246, 0.35)",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.7), 0 0 35px rgba(59, 130, 246, 0.15)",
            borderRadius: 20,
            padding: "26px",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: "rgba(59, 130, 246, 0.2)",
                  color: "#60a5fa",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <FileText size={20} />
              </div>
              <div>
                <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#fff", margin: 0 }}>
                  Automated Daily Standup & Sprint Report
                </h2>
                <span style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
                  Instant aggregation of completed tasks, active work, and schedule blockers
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              style={{
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                color: "#94a3b8",
                cursor: "pointer",
                width: 32,
                height: 32,
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Format selector tabs */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 16,
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              <button
                type="button"
                onClick={() => setFormat("markdown")}
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  background: format === "markdown" ? "rgba(59, 130, 246, 0.25)" : "transparent",
                  color: format === "markdown" ? "#93c5fd" : "#94a3b8",
                  border: format === "markdown" ? "1px solid rgba(59, 130, 246, 0.4)" : "1px solid transparent",
                }}
              >
                Slack / Markdown
              </button>
              <button
                type="button"
                onClick={() => setFormat("email")}
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  background: format === "email" ? "rgba(59, 130, 246, 0.25)" : "transparent",
                  color: format === "email" ? "#93c5fd" : "#94a3b8",
                  border: format === "email" ? "1px solid rgba(59, 130, 246, 0.4)" : "1px solid transparent",
                }}
              >
                Executive Email
              </button>
              <button
                type="button"
                onClick={() => setFormat("retro")}
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  background: format === "retro" ? "rgba(59, 130, 246, 0.25)" : "transparent",
                  color: format === "retro" ? "#93c5fd" : "#94a3b8",
                  border: format === "retro" ? "1px solid rgba(59, 130, 246, 0.4)" : "1px solid transparent",
                }}
              >
                Sprint Retrospective
              </button>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                onClick={handleCopy}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 14px",
                  borderRadius: 8,
                  background: copied ? "rgba(16, 185, 129, 0.2)" : "rgba(255, 255, 255, 0.08)",
                  border: copied ? "1px solid #10b981" : "1px solid rgba(255, 255, 255, 0.15)",
                  color: copied ? "#34d399" : "#fff",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied!" : "Copy Report"}
              </button>

              <button
                type="button"
                onClick={handleDownload}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 14px",
                  borderRadius: 8,
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  color: "#fff",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <Download size={14} />
                .MD
              </button>

              <button
                type="button"
                onClick={handleShareToChat}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 14px",
                  borderRadius: 8,
                  background: shared ? "rgba(16, 185, 129, 0.3)" : "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                  border: "none",
                  color: "#fff",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <Send size={14} />
                {shared ? "Posted to Chat!" : "Post to Team Chat"}
              </button>
            </div>
          </div>

          {/* Code/Preview Box */}
          <textarea
            readOnly
            value={generatedText}
            rows={14}
            style={{
              width: "100%",
              background: "rgba(10, 14, 26, 0.85)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: 12,
              padding: "16px",
              color: "#f1f5f9",
              fontFamily: "monospace",
              fontSize: 13,
              lineHeight: 1.6,
              resize: "vertical",
              outline: "none",
              boxShadow: "inset 0 2px 10px rgba(0, 0, 0, 0.5)",
            }}
          />
        </motion.div>
      </div>
    </>
  );
}
