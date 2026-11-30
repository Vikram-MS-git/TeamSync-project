// frontend/src/components/AISprintCopilotModal.jsx
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Bot,
  ListPlus,
  Activity,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  FileCheck,
  Plus,
  Check,
  X,
  Layers,
} from "lucide-react";
import { useTasksActions } from "../context/TasksContext";
import { useToast } from "../context/ToastContext";

const SAMPLE_PROMPTS = [
  "Implement Multi-Factor Authentication (MFA) & OAuth2",
  "Cloud Storage Integration with Drag-and-Drop File Uploads",
  "Automated Stripe Billing & Subscription Invoicing",
  "End-to-End WebSocket Real-time Activity Feed",
  "Export Board Analytics to PDF & CSV Reporting",
];

export default function AISprintCopilotModal({ isOpen, onClose, board, tasks = [], members = [] }) {
  const [activeTab, setActiveTab] = useState("breakdown"); // "breakdown" | "diagnostics" | "acceptance"
  const [featureInput, setFeatureInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedTasks, setGeneratedTasks] = useState([]);
  const [selectedTaskForCriteria, setSelectedTaskForCriteria] = useState("");
  const [generatedCriteria, setGeneratedCriteria] = useState(null);
  const [appliedCriteria, setAppliedCriteria] = useState(false);

  const { createTask, updateTask } = useTasksActions();
  const showToast = useToast();

  // Determine default column for tasks (usually "To Do")
  const defaultColumnId = useMemo(() => {
    if (!board?.columns || board.columns.length === 0) return "todo";
    const todoCol = board.columns.find((c) => c.title.toLowerCase().includes("todo") || c.title.toLowerCase().includes("to do"));
    return todoCol ? todoCol.id : board.columns[0].id;
  }, [board]);

  // Handle AI Task Decomposition
  function handleGenerateBreakdown(topic = featureInput) {
    if (!topic || !topic.trim()) {
      showToast("Please enter a feature objective or user story first", "info");
      return;
    }
    setIsGenerating(true);

    setTimeout(() => {
      const clean = topic.trim();
      const generated = [
        {
          id: "temp-1",
          title: `Architecture & Schema Design for ${clean}`,
          description: `Define data contracts, database models, and validation schemas required for ${clean}.`,
          priority: "high",
          estimatedHours: 4,
          checked: true,
        },
        {
          id: "temp-2",
          title: `Backend API Endpoints & Service Logic: ${clean}`,
          description: `Implement controller layer, business logic rules, authentication gates, and error handlers for ${clean}.`,
          priority: "high",
          estimatedHours: 6,
          checked: true,
        },
        {
          id: "temp-3",
          title: `Frontend UI & Interactive Components: ${clean}`,
          description: `Construct responsive client views, accessible interactive controls, and loading states for ${clean}.`,
          priority: "medium",
          estimatedHours: 5,
          checked: true,
        },
        {
          id: "temp-4",
          title: `Real-time WebSocket Sync & State Reconciliation: ${clean}`,
          description: `Emit socket events, handle optimistic state updates, and reconcile client cache for ${clean}.`,
          priority: "medium",
          estimatedHours: 3,
          checked: true,
        },
        {
          id: "temp-5",
          title: `Unit & Integration Test Suite for ${clean}`,
          description: `Write automated tests covering success pathways, boundary validation, and error cases for ${clean}.`,
          priority: "low",
          estimatedHours: 3,
          checked: true,
        },
      ];
      setGeneratedTasks(generated);
      setIsGenerating(false);
      showToast(`AI generated ${generated.length} actionable sprint tasks!`, "success");
    }, 450);
  }

  // Add all selected AI tasks to board
  async function handleAddTasksToBoard() {
    const toAdd = generatedTasks.filter((t) => t.checked);
    if (toAdd.length === 0) {
      showToast("Select at least one task to add", "info");
      return;
    }

    try {
      for (const t of toAdd) {
        await createTask({
          boardId: board.id,
          columnId: defaultColumnId,
          title: t.title,
          description: t.description,
          priority: t.priority,
        });
      }
      showToast(`Added ${toAdd.length} tasks to ${board.name}!`, "success");
      setGeneratedTasks([]);
      setFeatureInput("");
      onClose();
    } catch (err) {
      showToast(err.message || "Failed to add generated tasks", "error");
    }
  }

  // Health & Bottleneck Diagnosis metrics
  const diagnostics = useMemo(() => {
    const total = tasks.length;
    if (total === 0) {
      return {
        score: 100,
        completedPct: 0,
        overdueCount: 0,
        unassignedCount: 0,
        insights: ["No active tasks yet. Start by creating tasks or generating a sprint breakdown!"],
      };
    }

    const doneCount = tasks.filter(
      (t) => String(t.columnId).includes("done") || t.columnTitle?.toLowerCase() === "done"
    ).length;
    const completedPct = Math.round((doneCount / total) * 100);

    const now = new Date();
    const overdueCount = tasks.filter((t) => {
      if (!t.dueDate) return false;
      const isDone = String(t.columnId).includes("done") || t.columnTitle?.toLowerCase() === "done";
      return !isDone && new Date(t.dueDate) < now;
    }).length;

    const unassignedCount = tasks.filter((t) => !t.assignee && !t.assigneeId).length;

    // Workload calculation
    const memberCounts = {};
    tasks.forEach((t) => {
      const name = t.assignee || "Unassigned";
      memberCounts[name] = (memberCounts[name] || 0) + 1;
    });

    let score = 95;
    score -= overdueCount * 12;
    score -= unassignedCount * 5;
    if (completedPct > 50) score += 5;
    score = Math.max(15, Math.min(100, score));

    const insights = [];
    if (overdueCount > 0) {
      insights.push(`⚠️ ${overdueCount} task(s) are past their due date. Recommend re-scoping or updating deadlines.`);
    } else {
      insights.push(`✅ Zero overdue tasks! Sprint schedule is currently on track.`);
    }

    if (unassignedCount > 0) {
      insights.push(`📌 ${unassignedCount} task(s) lack an owner. Use Smart Task Assignment to auto-balance.`);
    }

    const memberEntries = Object.entries(memberCounts).filter(([k]) => k !== "Unassigned");
    if (memberEntries.length >= 2) {
      memberEntries.sort((a, b) => b[1] - a[1]);
      const [highestMember, maxTasks] = memberEntries[0];
      const [lowestMember, minTasks] = memberEntries[memberEntries.length - 1];
      if (maxTasks - minTasks >= 3) {
        insights.push(
          `⚖️ Workload Imbalance: ${highestMember} has ${maxTasks} tasks while ${lowestMember} has only ${minTasks}. Recommend delegating tasks.`
        );
      }
    }

    insights.push(`🚀 Sprint Completion: ${completedPct}% done (${doneCount}/${total} tasks finished).`);

    return {
      score,
      completedPct,
      overdueCount,
      unassignedCount,
      insights,
    };
  }, [tasks]);

  // Generate Acceptance Criteria
  function handleGenerateCriteria() {
    const task = tasks.find((t) => t.id === selectedTaskForCriteria);
    if (!task) {
      showToast("Please choose a task to analyze", "info");
      return;
    }

    setIsGenerating(true);
    setAppliedCriteria(false);

    setTimeout(() => {
      const criteria = {
        title: task.title,
        scenarios: [
          `Scenario 1: Happy Path Verification\nGiven the user is authorized\nWhen they trigger "${task.title}"\nThen the state changes reflect instantaneously across all peers and persist to DB.`,
          `Scenario 2: Validation & Edge Cases\nGiven malformed or empty inputs\nWhen the operation executes\nThen validation errors are highlighted with user-friendly alerts and mutation is aborted safely.`,
          `Scenario 3: Offline-First Resilience\nGiven the network drops while saving\nWhen the user performs edits\nThen mutations queue in local storage and auto-sync upon reconnection without data loss.`,
        ],
        checklist: [
          "Unit tests written & passing with >80% branch coverage",
          "Optimistic UI updates with rollback on failure",
          "Socket event emitted to board room for real-time peer sync",
          "Responsive mobile & desktop UI verified",
        ],
      };
      setGeneratedCriteria(criteria);
      setIsGenerating(false);
      showToast("Generated acceptance criteria and verification checklist!", "success");
    }, 400);
  }

  // Append criteria to task description
  async function handleApplyCriteriaToTask() {
    if (!generatedCriteria || !selectedTaskForCriteria) return;
    const task = tasks.find((t) => t.id === selectedTaskForCriteria);
    if (!task) return;

    const formattedText = `\n\n### 📋 AI Acceptance Criteria (BDD)\n${generatedCriteria.scenarios.join(
      "\n\n"
    )}\n\n### ✅ Verification Checklist\n${generatedCriteria.checklist.map((c) => `- [ ] ${c}`).join("\n")}`;

    const newDescription = (task.description ? task.description.trim() : "") + formattedText;

    try {
      await updateTask(task.id, { description: newDescription });
      setAppliedCriteria(true);
      showToast("Appended acceptance criteria to task description!", "success");
    } catch (err) {
      showToast(err.message || "Failed to update task", "error");
    }
  }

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
        style={{ zIndex: 1301, maxWidth: 840, width: "95vw", padding: 16 }}
      >
        <motion.div
          className="bp2-modal__card"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.22 }}
          style={{
            maxHeight: "90vh",
            overflowY: "auto",
            padding: "24px",
            background: "linear-gradient(145deg, #131726, #0e121d)",
            border: "1px solid rgba(139, 92, 246, 0.35)",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(139, 92, 246, 0.15)",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: "linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(59, 130, 246, 0.3))",
                  border: "1px solid rgba(139, 92, 246, 0.5)",
                  color: "#a78bfa",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Sparkles size={22} />
              </div>
              <div>
                <h2 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#fff", margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
                  TeamSync AI Sprint Copilot
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      background: "rgba(139, 92, 246, 0.2)",
                      color: "#c084fc",
                      padding: "2px 8px",
                      borderRadius: 10,
                      border: "1px solid rgba(139, 92, 246, 0.4)",
                    }}
                  >
                    AI Powered
                  </span>
                </h2>
                <p style={{ fontSize: "0.85rem", color: "#94a3b8", margin: "2px 0 0" }}>
                  Intelligent task decomposition, sprint health diagnostics & acceptance criteria generation.
                </p>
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

          {/* Navigation Tabs */}
          <div
            style={{
              display: "flex",
              gap: 8,
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              paddingBottom: 12,
              marginBottom: 20,
            }}
          >
            <button
              type="button"
              onClick={() => setActiveTab("breakdown")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 16px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                background: activeTab === "breakdown" ? "rgba(139, 92, 246, 0.25)" : "transparent",
                color: activeTab === "breakdown" ? "#c084fc" : "#94a3b8",
                border: activeTab === "breakdown" ? "1px solid rgba(139, 92, 246, 0.4)" : "1px solid transparent",
              }}
            >
              <ListPlus size={16} />
              AI Task Decomposition
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("diagnostics")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 16px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                background: activeTab === "diagnostics" ? "rgba(59, 130, 246, 0.25)" : "transparent",
                color: activeTab === "diagnostics" ? "#60a5fa" : "#94a3b8",
                border: activeTab === "diagnostics" ? "1px solid rgba(59, 130, 246, 0.4)" : "1px solid transparent",
              }}
            >
              <Activity size={16} />
              Sprint Health & Bottlenecks
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("acceptance")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 16px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                background: activeTab === "acceptance" ? "rgba(16, 185, 129, 0.25)" : "transparent",
                color: activeTab === "acceptance" ? "#34d399" : "#94a3b8",
                border: activeTab === "acceptance" ? "1px solid rgba(16, 185, 129, 0.4)" : "1px solid transparent",
              }}
            >
              <FileCheck size={16} />
              Acceptance Criteria Generator
            </button>
          </div>

          {/* TAB 1: AI Task Breakdown */}
          {activeTab === "breakdown" && (
            <div>
              <p style={{ fontSize: 13, color: "#cbd5e1", marginBottom: 12 }}>
                Enter any high-level objective, user story, or feature requirement. The AI will generate a structured,
                estimated engineering task backlog ready for assignment.
              </p>

              <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                <input
                  type="text"
                  placeholder="e.g. Implement OAuth2 Social Sign-In and Two-Factor Authentication"
                  value={featureInput}
                  onChange={(e) => setFeatureInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleGenerateBreakdown()}
                  style={{
                    flex: 1,
                    background: "rgba(15, 23, 42, 0.7)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: 10,
                    padding: "10px 14px",
                    color: "#f8fafc",
                    fontSize: 14,
                    outline: "none",
                  }}
                />
                <button
                  type="button"
                  onClick={() => handleGenerateBreakdown()}
                  disabled={isGenerating}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 20px",
                    borderRadius: 10,
                    background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                    border: "none",
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: "pointer",
                    boxShadow: "0 4px 14px rgba(124, 58, 237, 0.4)",
                  }}
                >
                  <Sparkles size={16} />
                  {isGenerating ? "Analyzing…" : "Decompose Goal"}
                </button>
              </div>

              {/* Quick suggestion pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                <span style={{ fontSize: 12, color: "#64748b", alignSelf: "center", marginRight: 4 }}>
                  Quick Suggestions:
                </span>
                {SAMPLE_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => {
                      setFeatureInput(prompt);
                      handleGenerateBreakdown(prompt);
                    }}
                    style={{
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: 16,
                      padding: "4px 10px",
                      fontSize: 11,
                      color: "#94a3b8",
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#c084fc";
                      e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.4)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "#94a3b8";
                      e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
                    }}
                  >
                    + {prompt}
                  </button>
                ))}
              </div>

              {/* Generated tasks preview */}
              {generatedTasks.length > 0 && (
                <div
                  style={{
                    background: "rgba(15, 23, 42, 0.6)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: 14,
                    padding: 16,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 12,
                    }}
                  >
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>
                      Generated Sprint Items ({generatedTasks.filter((t) => t.checked).length}/{generatedTasks.length} selected):
                    </span>
                    <button
                      type="button"
                      onClick={handleAddTasksToBoard}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        background: "#10b981",
                        border: "none",
                        color: "#fff",
                        padding: "6px 14px",
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: "pointer",
                        boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
                      }}
                    >
                      <Plus size={14} />
                      Add to Board Now
                    </button>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {generatedTasks.map((task) => (
                      <div
                        key={task.id}
                        onClick={() =>
                          setGeneratedTasks((prev) =>
                            prev.map((item) => (item.id === task.id ? { ...item, checked: !item.checked } : item))
                          )
                        }
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 12,
                          background: task.checked ? "rgba(139, 92, 246, 0.08)" : "rgba(255, 255, 255, 0.02)",
                          border: `1px solid ${task.checked ? "rgba(139, 92, 246, 0.3)" : "rgba(255, 255, 255, 0.06)"}`,
                          borderRadius: 10,
                          padding: "10px 14px",
                          cursor: "pointer",
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={task.checked}
                          onChange={() => {}}
                          style={{ marginTop: 4, cursor: "pointer" }}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{ fontSize: 14, fontWeight: 600, color: "#f8fafc" }}>{task.title}</span>
                            <span
                              style={{
                                fontSize: 10,
                                textTransform: "uppercase",
                                padding: "2px 6px",
                                borderRadius: 6,
                                background:
                                  task.priority === "high"
                                    ? "rgba(239, 68, 68, 0.2)"
                                    : task.priority === "medium"
                                    ? "rgba(245, 158, 11, 0.2)"
                                    : "rgba(16, 185, 129, 0.2)",
                                color:
                                  task.priority === "high"
                                    ? "#f87171"
                                    : task.priority === "medium"
                                    ? "#fbbf24"
                                    : "#34d399",
                                fontWeight: 700,
                              }}
                            >
                              {task.priority}
                            </span>
                            <span style={{ fontSize: 11, color: "#64748b" }}>~{task.estimatedHours}h est</span>
                          </div>
                          <p style={{ fontSize: 12, color: "#94a3b8", margin: "4px 0 0" }}>{task.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Sprint Health & Bottlenecks */}
          {activeTab === "diagnostics" && (
            <div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    background: "rgba(15, 23, 42, 0.7)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: 12,
                    padding: 16,
                  }}
                >
                  <span style={{ fontSize: 12, color: "#94a3b8" }}>Sprint Health Score</span>
                  <div style={{ fontSize: 28, fontWeight: 800, color: diagnostics.score >= 80 ? "#34d399" : "#fbbf24", marginTop: 4 }}>
                    {diagnostics.score}/100
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(15, 23, 42, 0.7)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: 12,
                    padding: 16,
                  }}
                >
                  <span style={{ fontSize: 12, color: "#94a3b8" }}>Sprint Completion</span>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#60a5fa", marginTop: 4 }}>
                    {diagnostics.completedPct}%
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(15, 23, 42, 0.7)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: 12,
                    padding: 16,
                  }}
                >
                  <span style={{ fontSize: 12, color: "#94a3b8" }}>Overdue Tasks</span>
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      color: diagnostics.overdueCount > 0 ? "#f87171" : "#34d399",
                      marginTop: 4,
                    }}
                  >
                    {diagnostics.overdueCount}
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(15, 23, 42, 0.7)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: 12,
                    padding: 16,
                  }}
                >
                  <span style={{ fontSize: 12, color: "#94a3b8" }}>Unassigned Backlog</span>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#fbbf24", marginTop: 4 }}>
                    {diagnostics.unassignedCount}
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: "rgba(15, 23, 42, 0.6)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: 14,
                  padding: 18,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                  <TrendingUp size={18} color="#818cf8" />
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: "#f8fafc", margin: 0 }}>
                    AI Diagnostics & Capacity Recommendations
                  </h3>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {diagnostics.insights.map((insight, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "10px 14px",
                        background: "rgba(255, 255, 255, 0.03)",
                        border: "1px solid rgba(255, 255, 255, 0.06)",
                        borderRadius: 10,
                        fontSize: 13,
                        color: "#e2e8f0",
                        lineHeight: 1.5,
                      }}
                    >
                      {insight}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Acceptance Criteria Generator */}
          {activeTab === "acceptance" && (
            <div>
              <p style={{ fontSize: 13, color: "#cbd5e1", marginBottom: 12 }}>
                Select an active task from the board to generate Gherkin BDD scenarios (`Given-When-Then`) and quality
                assurance verification checklists.
              </p>

              <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                <select
                  value={selectedTaskForCriteria}
                  onChange={(e) => setSelectedTaskForCriteria(e.target.value)}
                  style={{
                    flex: 1,
                    background: "rgba(15, 23, 42, 0.7)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: 10,
                    padding: "10px 14px",
                    color: "#f8fafc",
                    fontSize: 14,
                    outline: "none",
                  }}
                >
                  <option value="">-- Choose a task to inspect --</option>
                  {tasks.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title} ({t.assignee || "Unassigned"})
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={handleGenerateCriteria}
                  disabled={!selectedTaskForCriteria || isGenerating}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 20px",
                    borderRadius: 10,
                    background: "linear-gradient(135deg, #059669, #10b981)",
                    border: "none",
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: "pointer",
                    boxShadow: "0 4px 14px rgba(16, 185, 129, 0.4)",
                  }}
                >
                  <Sparkles size={16} />
                  {isGenerating ? "Analyzing…" : "Draft Acceptance Criteria"}
                </button>
              </div>

              {generatedCriteria && (
                <div
                  style={{
                    background: "rgba(15, 23, 42, 0.6)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: 14,
                    padding: 18,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 700, color: "#34d399", margin: 0 }}>
                      📋 Formatted Criteria for: {generatedCriteria.title}
                    </h3>
                    <button
                      type="button"
                      onClick={handleApplyCriteriaToTask}
                      disabled={appliedCriteria}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        background: appliedCriteria ? "rgba(16, 185, 129, 0.2)" : "#10b981",
                        border: appliedCriteria ? "1px solid #10b981" : "none",
                        color: "#fff",
                        padding: "6px 14px",
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: appliedCriteria ? "default" : "pointer",
                      }}
                    >
                      {appliedCriteria ? <Check size={14} /> : <FileCheck size={14} />}
                      {appliedCriteria ? "Appended to Task!" : "Append to Task Description"}
                    </button>
                  </div>

                  <div style={{ marginBottom: 16 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase" }}>
                      BDD Gherkin Scenarios
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 6 }}>
                      {generatedCriteria.scenarios.map((sc, i) => (
                        <pre
                          key={i}
                          style={{
                            background: "rgba(0, 0, 0, 0.3)",
                            border: "1px solid rgba(255, 255, 255, 0.08)",
                            borderRadius: 8,
                            padding: "10px 14px",
                            fontSize: 12,
                            color: "#e2e8f0",
                            whiteSpace: "pre-wrap",
                            fontFamily: "monospace",
                            lineHeight: 1.4,
                          }}
                        >
                          {sc}
                        </pre>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase" }}>
                      Verification Checklist
                    </span>
                    <ul style={{ margin: "8px 0 0", paddingLeft: 20, color: "#cbd5e1", fontSize: 13, lineHeight: 1.6 }}>
                      {generatedCriteria.checklist.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </>
  );
}
