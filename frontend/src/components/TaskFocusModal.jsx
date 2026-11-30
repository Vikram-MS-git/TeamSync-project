// frontend/src/components/TaskFocusModal.jsx
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  CheckCircle2,
  Circle,
  X,
  Target,
  Sparkles,
  Clock,
  Coffee,
  Check,
} from "lucide-react";
import { useSocket } from "../context/SocketContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { useTasksActions } from "../context/TasksContext";

// Simple Web Audio noise generator for ambient focus soundscapes (100% offline, 0 bytes external audio)
class AmbientSoundGenerator {
  constructor() {
    this.ctx = null;
    this.gainNode = null;
    this.noiseNode = null;
    this.isPlaying = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  }

  playRain() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") this.ctx.resume();

    // Generate brown/pink filtered noise buffer (sounds like rain / waterfall)
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 3.5;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    // Filter to make it warm and soothing
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(800, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start();
    this.noiseNode = noise;
    this.gainNode = gain;
    this.isPlaying = true;
  }

  stop() {
    try {
      if (this.noiseNode) {
        this.noiseNode.stop();
        this.noiseNode.disconnect();
        this.noiseNode = null;
      }
      this.isPlaying = false;
    } catch {
      // ignore
    }
  }
}

const audioGen = new AmbientSoundGenerator();

export default function TaskFocusModal({ isOpen, onClose, task, boardId }) {
  const { socket } = useSocket() || {};
  const { user } = useAuth() || {};
  const showToast = useToast();
  const { updateTask } = useTasksActions();

  const [mode, setMode] = useState("work"); // "work" (25m) | "shortBreak" (5m) | "longBreak" (15m)
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [ambientAudio, setAmbientAudio] = useState(false);
  const [sessionChecklist, setSessionChecklist] = useState([
    { id: "1", text: "Break goal down into immediate next step", done: false },
    { id: "2", text: "Close distracting tabs & turn off notifications", done: true },
    { id: "3", text: "Execute core implementation", done: false },
    { id: "4", text: "Verify results & commit progress", done: false },
  ]);
  const [newCheckItem, setNewCheckItem] = useState("");

  const timerRef = useRef(null);

  // Switch modes
  const handleSetMode = (newMode) => {
    setMode(newMode);
    setIsRunning(false);
    if (newMode === "work") setTimeLeft(25 * 60);
    else if (newMode === "shortBreak") setTimeLeft(5 * 60);
    else if (newMode === "longBreak") setTimeLeft(15 * 60);
  };

  // Broadcast focus presence via Socket.IO
  useEffect(() => {
    if (!socket || !boardId) return;

    if (isOpen && isRunning && mode === "work") {
      socket.emit("user:focus", {
        boardId,
        userName: user?.name || "Teammate",
        taskTitle: task?.title || "Deep Focus Task",
        isFocusing: true,
      });
    } else if (!isOpen || !isRunning) {
      socket.emit("user:focus", {
        boardId,
        userName: user?.name || "Teammate",
        taskTitle: "",
        isFocusing: false,
      });
    }

    return () => {
      socket.emit("user:focus", {
        boardId,
        userName: user?.name || "Teammate",
        taskTitle: "",
        isFocusing: false,
      });
    };
  }, [isOpen, isRunning, mode, socket, boardId, task?.title, user?.name]);

  // Timer loop
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            audioGen.stop();
            setAmbientAudio(false);
            showToast(mode === "work" ? "🎉 Focus session complete! Time for a break." : "Break finished! Ready to focus?", "success");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, mode, showToast]);

  // Ambient sound toggle
  const toggleAmbientSound = () => {
    if (ambientAudio) {
      audioGen.stop();
      setAmbientAudio(false);
    } else {
      audioGen.playRain();
      setAmbientAudio(true);
    }
  };

  // Clean audio on unmount
  useEffect(() => {
    return () => {
      audioGen.stop();
    };
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleAddChecklist = (e) => {
    e.preventDefault();
    if (!newCheckItem.trim()) return;
    setSessionChecklist((prev) => [
      ...prev,
      { id: Math.random().toString(36).substr(2, 9), text: newCheckItem.trim(), done: false },
    ]);
    setNewCheckItem("");
  };

  const toggleChecklist = (id) => {
    setSessionChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  // Log 25m Focus Time to Task Description
  const handleLogFocusTime = async () => {
    if (!task?.id) return;
    const dateStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const logEntry = `\n- ⏱️ Focus Session completed at ${dateStr} (25 min by ${user?.name || "Member"})`;
    const newDesc = (task.description ? task.description.trim() : "") + logEntry;

    try {
      await updateTask(task.id, { description: newDesc });
      showToast("Logged 25m focus work to task activity!", "success");
    } catch (err) {
      showToast(err.message || "Failed to log time", "error");
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <motion.div
        className="bp2-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => {
          audioGen.stop();
          onClose();
        }}
        style={{ zIndex: 1300 }}
      />
      <div
        className="bp2-modal"
        role="dialog"
        aria-modal="true"
        style={{ zIndex: 1301, maxWidth: 650, width: "95vw", padding: 16 }}
      >
        <motion.div
          className="bp2-modal__card"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.22 }}
          style={{
            background: "linear-gradient(160deg, #101426, #090c14)",
            border: "1px solid rgba(99, 102, 241, 0.35)",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.7), 0 0 35px rgba(99, 102, 241, 0.15)",
            borderRadius: 20,
            padding: "26px",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "rgba(99, 102, 241, 0.2)",
                  color: "#818cf8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Target size={20} />
              </div>
              <div>
                <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#fff", margin: 0 }}>
                  Smart Deep Focus Mode
                </h2>
                <span style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
                  {task?.title ? `Task: ${task.title}` : "General Sprint Focus Session"}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                audioGen.stop();
                onClose();
              }}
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

          {/* Mode Switcher */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 8,
              background: "rgba(255, 255, 255, 0.04)",
              padding: "4px",
              borderRadius: 14,
              marginBottom: 24,
            }}
          >
            <button
              type="button"
              onClick={() => handleSetMode("work")}
              style={{
                flex: 1,
                padding: "8px 12px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                background: mode === "work" ? "rgba(99, 102, 241, 0.3)" : "transparent",
                color: mode === "work" ? "#a5b4fc" : "#94a3b8",
                border: mode === "work" ? "1px solid rgba(99, 102, 241, 0.5)" : "none",
              }}
            >
              🎯 Pomodoro (25m)
            </button>
            <button
              type="button"
              onClick={() => handleSetMode("shortBreak")}
              style={{
                flex: 1,
                padding: "8px 12px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                background: mode === "shortBreak" ? "rgba(16, 185, 129, 0.25)" : "transparent",
                color: mode === "shortBreak" ? "#6ee7b7" : "#94a3b8",
                border: mode === "shortBreak" ? "1px solid rgba(16, 185, 129, 0.4)" : "none",
              }}
            >
              ☕ Short Break (5m)
            </button>
            <button
              type="button"
              onClick={() => handleSetMode("longBreak")}
              style={{
                flex: 1,
                padding: "8px 12px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                background: mode === "longBreak" ? "rgba(59, 130, 246, 0.25)" : "transparent",
                color: mode === "longBreak" ? "#93c5fd" : "#94a3b8",
                border: mode === "longBreak" ? "1px solid rgba(59, 130, 246, 0.4)" : "none",
              }}
            >
              🌿 Long Break (15m)
            </button>
          </div>

          {/* Big Digital Clock Display */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(15, 23, 42, 0.6)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: 20,
              padding: "30px 20px",
              marginBottom: 24,
              boxShadow: "inset 0 0 30px rgba(0, 0, 0, 0.4)",
            }}
          >
            <div
              style={{
                fontSize: "4.5rem",
                fontWeight: 800,
                fontFamily: "monospace",
                color: isRunning ? "#a5b4fc" : "#cbd5e1",
                letterSpacing: "2px",
                lineHeight: 1,
                textShadow: isRunning ? "0 0 25px rgba(129, 140, 248, 0.5)" : "none",
              }}
            >
              {formatTime(timeLeft)}
            </div>
            <span style={{ fontSize: 13, color: "#64748b", marginTop: 8 }}>
              {isRunning ? "Deep work in progress… Teammates can see your focus badge" : "Paused"}
            </span>

            {/* Timer Controls */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 20 }}>
              <button
                type="button"
                onClick={() => setIsRunning((prev) => !prev)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 24px",
                  borderRadius: 12,
                  background: isRunning ? "rgba(239, 68, 68, 0.2)" : "linear-gradient(135deg, #6366f1, #4f46e5)",
                  border: isRunning ? "1px solid #ef4444" : "none",
                  color: "#fff",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: isRunning ? "none" : "0 4px 15px rgba(99, 102, 241, 0.4)",
                }}
              >
                {isRunning ? <Pause size={18} /> : <Play size={18} />}
                {isRunning ? "Pause" : "Start Focus Session"}
              </button>

              <button
                type="button"
                onClick={() => handleSetMode(mode)}
                title="Reset Timer"
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#94a3b8",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <RotateCcw size={18} />
              </button>

              <button
                type="button"
                onClick={toggleAmbientSound}
                title="Toggle Soothing Ambient Rain Sounds (Web Audio)"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "10px 16px",
                  borderRadius: 12,
                  background: ambientAudio ? "rgba(56, 189, 248, 0.2)" : "rgba(255, 255, 255, 0.05)",
                  border: ambientAudio ? "1px solid #38bdf8" : "1px solid rgba(255, 255, 255, 0.1)",
                  color: ambientAudio ? "#38bdf8" : "#94a3b8",
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                {ambientAudio ? <Volume2 size={16} /> : <VolumeX size={16} />}
                {ambientAudio ? "Ambient Rain (On)" : "Sound: Off"}
              </button>
            </div>
          </div>

          {/* Checklist for current session */}
          <div
            style={{
              background: "rgba(15, 23, 42, 0.6)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: 14,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>
                Session Micro-Goals ({sessionChecklist.filter((c) => c.done).length}/{sessionChecklist.length})
              </span>
              {task?.id && (
                <button
                  type="button"
                  onClick={handleLogFocusTime}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#818cf8",
                    fontSize: 12,
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  Log completed 25m to Task
                </button>
              )}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {sessionChecklist.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleChecklist(item.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "6px 10px",
                    borderRadius: 8,
                    background: item.done ? "rgba(16, 185, 129, 0.08)" : "rgba(255, 255, 255, 0.02)",
                    border: `1px solid ${item.done ? "rgba(16, 185, 129, 0.2)" : "rgba(255, 255, 255, 0.05)"}`,
                    cursor: "pointer",
                  }}
                >
                  {item.done ? (
                    <CheckCircle2 size={16} color="#34d399" />
                  ) : (
                    <Circle size={16} color="#64748b" />
                  )}
                  <span
                    style={{
                      fontSize: 13,
                      color: item.done ? "#94a3b8" : "#f1f5f9",
                      textDecoration: item.done ? "line-through" : "none",
                    }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddChecklist} style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <input
                type="text"
                placeholder="Add custom step for this session..."
                value={newCheckItem}
                onChange={(e) => setNewCheckItem(e.target.value)}
                style={{
                  flex: 1,
                  background: "rgba(0, 0, 0, 0.3)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: 8,
                  padding: "6px 12px",
                  fontSize: 13,
                  color: "#fff",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                style={{
                  background: "rgba(99, 102, 241, 0.25)",
                  border: "1px solid rgba(99, 102, 241, 0.4)",
                  color: "#a5b4fc",
                  borderRadius: 8,
                  padding: "6px 12px",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Add
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </>
  );
}
