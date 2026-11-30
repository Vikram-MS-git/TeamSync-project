import * as boardRepository from "../repositories/boardRepository.js";
import * as taskRepository from "../repositories/taskRepository.js";
import * as userRepository from "../repositories/userRepository.js";
import { Task } from "../models/Task.js";
import * as activityService from "./activityService.js";
import { NotFoundError, ForbiddenError, BadRequestError } from "../utils/AppError.js";

function isOwner(board, userId) {
  return board.owner.toString() === String(userId);
}

function isMember(board, userId) {
  return isOwner(board, userId) || board.members.some((m) => m.toString() === String(userId));
}

// Exported so taskService can reuse the same access checks without
// duplicating the "owner or member" logic.
export async function getBoardForAccess(boardId) {
  const board = await boardRepository.findById(boardId);
  if (!board) throw new NotFoundError("Board");
  return board;
}

export function assertMember(board, userId) {
  if (!isMember(board, userId)) throw new ForbiddenError();
}

export function assertOwner(board, userId) {
  if (!isOwner(board, userId)) throw new ForbiddenError();
}

export async function getAllBoards(userId) {
  return boardRepository.findAllForUser(userId);
}

export async function getBoardById(id, userId) {
  const board = await getBoardForAccess(id);
  assertMember(board, userId);
  return board;
}

export async function getBoardStats(id, userId) {
  const board = await getBoardForAccess(id);
  assertMember(board, userId);
  return taskRepository.getStatsByBoardId(board._id);
}

export async function createBoard(data, ownerId) {
  return boardRepository.create({ ...data, ownerId });
}

export async function updateBoard(id, patch, userId) {
  const board = await getBoardForAccess(id);
  assertOwner(board, userId);
  const updated = await boardRepository.update(id, patch);
  if (!updated) throw new NotFoundError("Board");
  return updated;
}

export async function deleteBoard(id, userId) {
  const board = await getBoardForAccess(id);
  assertOwner(board, userId);
  const deleted = await boardRepository.remove(id);
  if (!deleted) throw new NotFoundError("Board");
}

// Members list, owner first, with names/emails resolved for display —
// this is what the Team page renders for a selected board.
export async function getMembers(id, userId) {
  const board = await getBoardForAccess(id);
  assertMember(board, userId);

  const memberIds = board.members.map((m) => m.toString());
  const users = await userRepository.findByIds([board.owner.toString(), ...memberIds]);
  const byId = new Map(users.map((u) => [u.id, u]));

  const owner = byId.get(board.owner.toString());
  const members = memberIds
    .map((id) => byId.get(id))
    .filter(Boolean)
    .map((u) => ({ id: u.id, name: u.name, email: u.email, role: "member" }));

  return [{ id: owner.id, name: owner.name, email: owner.email, role: "owner" }, ...members];
}

// Board membership invites are handled by invitationService now (an invite
// creates a pending Invitation the person must accept — see sendInvite there).
// This module keeps kickMember, since removing an existing member doesn't
// involve the invite flow at all.

export async function kickMember(id, requesterId, memberId) {
  const board = await getBoardForAccess(id);
  assertOwner(board, requesterId);

  if (isOwner(board, memberId)) {
    throw new ForbiddenError();
  }

  await boardRepository.removeMember(id, memberId);
  return getMembers(id, requesterId);
}

/**
 * Seed realistic sprint showcase data onto an existing board.
 */
export async function seedDemoData(boardId, userId) {
  const board = await getBoardForAccess(boardId);
  assertMember(board, userId);

  const todoCol =
    board.columns?.find((c) => c.title.toLowerCase().trim() === "to do") || board.columns?.[0];
  const doingCol =
    board.columns?.find(
      (c) =>
        c.title.toLowerCase().trim().includes("doing") ||
        c.title.toLowerCase().trim().includes("progress")
    ) || board.columns?.[1];
  const doneCol =
    board.columns?.find((c) => c.title.toLowerCase().trim() === "done") || board.columns?.[2];

  if (!todoCol || !doingCol || !doneCol) {
    throw new BadRequestError("Board columns are missing");
  }

  const currentUser = await userRepository.findById(userId);
  const members = await getMembers(boardId, userId);
  const assigneePool = members.length > 0 ? members : [{ id: currentUser.id, name: currentUser.name }];

  const now = new Date();
  const formatIsoDate = (offsetDays) =>
    new Date(now.getTime() + offsetDays * 24 * 3600 * 1000).toISOString().split("T")[0];

  const sampleTasks = [
    {
      title: "Implement OAuth2 & Multi-Factor Auth (MFA)",
      description: "Integrate JWT token rotation with Google and GitHub OAuth identity providers.",
      columnId: doingCol._id || doingCol.id,
      dueDate: formatIsoDate(1), // Tomorrow
      attachments: [
        {
          name: "auth_architecture_spec.pdf",
          url: "https://res.cloudinary.com/demo/image/upload/sample.pdf",
          size: 245000,
          mimeType: "application/pdf",
          uploadedByName: "Security Team",
        },
      ],
    },
    {
      title: "Interactive Sprint Burndown & Velocity Analytics",
      description: "Mathematical trajectory engine rendering 14-day sprint ideal vs. actual remaining story points.",
      columnId: doneCol._id || doneCol.id,
      dueDate: formatIsoDate(-2), // Completed early
      attachments: [
        {
          name: "sprint_velocity_report.pdf",
          url: "https://res.cloudinary.com/demo/image/upload/sample.pdf",
          size: 182000,
          mimeType: "application/pdf",
          uploadedByName: "Scrum Master",
        },
      ],
    },
    {
      title: "Optimize MongoDB Indexes for WebSocket Broadcasts",
      description: "Analyze query execution plans on boardId and assigneeId compound indices.",
      columnId: todoCol._id || todoCol.id,
      dueDate: formatIsoDate(3),
    },
    {
      title: "Design System & Dark Mode SaaS Token Polish",
      description: "Review glassmorphism tokens, backdrop blurs, and responsive navbar navigation drawers.",
      columnId: doneCol._id || doneCol.id,
      dueDate: formatIsoDate(-5),
    },
    {
      title: "Framer Motion Drag & Drop Physics Tuning",
      description: "Add layout transitions and drag bounds to ensure 60fps card movement across columns.",
      columnId: doingCol._id || doingCol.id,
      dueDate: formatIsoDate(2),
    },
    {
      title: "Automated Vitest & Jest Coverage Suite (100% Passing)",
      description: "End-to-end integration tests for optimistic concurrency control and offline sync.",
      columnId: doneCol._id || doneCol.id,
      dueDate: formatIsoDate(-4),
    },
    {
      title: "Client-Side IndexedDB Sync & Conflict Resolver (OCC)",
      description: "Handle HTTP 409 conflict states gracefully with side-by-side visual diff comparison.",
      columnId: doneCol._id || doneCol.id,
      dueDate: formatIsoDate(-6),
    },
    {
      title: "API Rate Limiting with Sliding Window Counter",
      description: "Prevent brute-force attempts on authentication and chat socket payloads.",
      columnId: todoCol._id || todoCol.id,
      dueDate: formatIsoDate(5),
    },
    {
      title: "Sprint Retrospective: Velocity & Burndown Analysis",
      description: "Compile sprint health metrics, architecture diagrams, and system performance benchmarks.",
      columnId: todoCol._id || todoCol.id,
      dueDate: formatIsoDate(-1), // Overdue for demonstration
    },
  ];

  const createdTasks = [];
  for (let i = 0; i < sampleTasks.length; i++) {
    const tData = sampleTasks[i];
    const assignee = assigneePool[i % assigneePool.length];

    const taskDoc = await Task.create({
      title: tData.title,
      description: tData.description,
      boardId: board._id,
      columnId: tData.columnId,
      assigneeId: assignee.id,
      assignee: assignee.name,
      dueDate: tData.dueDate,
      attachments: tData.attachments || [],
      version: 0,
    });

    createdTasks.push(taskDoc);
  }

  await activityService.logActivity({
    action: "created",
    actorId: userId,
    boardId: board._id,
    taskTitle: "Sample Sprint Data",
    details: { count: createdTasks.length },
  });

  return { count: createdTasks.length, tasks: createdTasks };
}

/**
 * One-click demo board creator with complete sprint data pre-populated.
 */
export async function createDemoBoard(userId) {
  const board = await createBoard(
    {
      name: "⚡ Sprint 42 – Core Platform & Showcase",
      description: "Live agile sprint showcase featuring pre-populated Kanban tasks, burndown velocity, and team workload analytics.",
    },
    userId
  );

  await seedDemoData(board.id || board._id, userId);
  return board;
}
