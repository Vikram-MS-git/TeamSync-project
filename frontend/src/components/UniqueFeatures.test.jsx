// frontend/src/components/UniqueFeatures.test.jsx
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import AISprintCopilotModal from "./AISprintCopilotModal.jsx";
import StandupReportModal from "./StandupReportModal.jsx";
import TaskFocusModal from "./TaskFocusModal.jsx";
import BoardReactions from "./BoardReactions.jsx";

vi.mock("../context/TasksContext", () => ({
  useTasksActions: () => ({
    createTask: vi.fn(),
    updateTask: vi.fn(),
  }),
}));

vi.mock("../context/ToastContext", () => ({
  useToast: () => vi.fn(),
}));

vi.mock("../context/SocketContext", () => ({
  useSocket: () => ({
    socket: { emit: vi.fn(), on: vi.fn(), off: vi.fn() },
    isConnected: true,
  }),
}));

vi.mock("../context/AuthContext", () => ({
  useAuth: () => ({
    user: { id: "user-1", name: "Alice Lead" },
  }),
}));

describe("Unique Features Component Suite", () => {
  const mockBoard = { id: "b1", name: "Alpha Sprint", columns: [{ id: "c1", title: "To Do" }] };
  const mockTasks = [
    { id: "t1", title: "Setup OAuth2", columnId: "c1", columnTitle: "To Do", assignee: "Bob" },
    { id: "t2", title: "Deploy API", columnId: "c3", columnTitle: "Done", assignee: "Alice" },
  ];

  it("renders AISprintCopilotModal and navigation tabs", () => {
    render(<AISprintCopilotModal isOpen={true} onClose={vi.fn()} board={mockBoard} tasks={mockTasks} />);
    expect(screen.getByText(/TeamSync AI Sprint Copilot/i)).toBeInTheDocument();
    expect(screen.getByText(/AI Task Decomposition/i)).toBeInTheDocument();
    expect(screen.getByText(/Sprint Health & Bottlenecks/i)).toBeInTheDocument();
    expect(screen.getByText(/Acceptance Criteria Generator/i)).toBeInTheDocument();
  });

  it("renders StandupReportModal with generated daily report", () => {
    render(<StandupReportModal isOpen={true} onClose={vi.fn()} board={mockBoard} tasks={mockTasks} />);
    expect(screen.getByText(/Automated Daily Standup & Sprint Report/i)).toBeInTheDocument();
    expect(screen.getByText(/Copy Report/i)).toBeInTheDocument();
    expect(screen.getByText(/Post to Team Chat/i)).toBeInTheDocument();
  });

  it("renders TaskFocusModal with Pomodoro timer and audio controls", () => {
    render(<TaskFocusModal isOpen={true} onClose={vi.fn()} task={mockTasks[0]} boardId={mockBoard.id} />);
    expect(screen.getByText(/Smart Deep Focus Mode/i)).toBeInTheDocument();
    expect(screen.getByText(/25:00/)).toBeInTheDocument();
    expect(screen.getByText(/Start Focus Session/i)).toBeInTheDocument();
  });

  it("renders BoardReactions floating pill button", () => {
    render(<BoardReactions boardId={mockBoard.id} />);
    expect(screen.getByTitle(/Team Reactions/i)).toBeInTheDocument();
  });
});
