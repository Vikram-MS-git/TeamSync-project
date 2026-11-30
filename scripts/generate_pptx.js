// scripts/generate_pptx.js
import pptxgen from "pptxgenjs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const outputPath = path.join(rootDir, "docs", "TeamSync_Project_Presentation.pptx");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_16x9";
pptx.title = "TeamSync - Smart Team Collaboration and Project Management System";
pptx.author = "VIKRAM M S";
pptx.subject = "MCA Capstone Mini Project II";

// Color Palette
const COLORS = {
  navy: "0F172A",
  indigo: "4F46E5",
  indigoLight: "6366F1",
  cyan: "0EA5E9",
  emerald: "059669",
  rose: "E11D48",
  amber: "D97706",
  slateDark: "1E293B",
  slateText: "334155",
  mutedText: "64748B",
  lightBg: "F8FAFC",
  cardBg: "F1F5F9",
  cardBorder: "CBD5E1",
  white: "FFFFFF",
  headerBanner: "1E1B4B"
};

// Helper: Add Standard Slide Header
function addSlideHeader(slide, category, title, badge = "TEAMSYNC") {
  // Top Banner
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: "100%",
    h: 1.05,
    fill: { color: COLORS.navy },
    line: { color: COLORS.indigo, width: 0 }
  });

  // Category breadcrumb
  slide.addText(category.toUpperCase(), {
    x: 0.8,
    y: 0.18,
    w: 8.5,
    h: 0.25,
    fontSize: 9,
    fontFace: "Calibri",
    color: "818CF8",
    bold: true,
    charSpacing: 1.5
  });

  // Slide Title
  slide.addText(title, {
    x: 0.8,
    y: 0.42,
    w: 8.5,
    h: 0.5,
    fontSize: 20,
    fontFace: "Calibri",
    color: COLORS.white,
    bold: true
  });

  // Badge on top right
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 10.4,
    y: 0.32,
    w: 2.1,
    h: 0.4,
    rectRadius: 0.1,
    fill: { color: "312E81" },
    line: { color: COLORS.indigoLight, width: 1 }
  });
  slide.addText(badge, {
    x: 10.4,
    y: 0.32,
    w: 2.1,
    h: 0.4,
    fontSize: 9,
    fontFace: "Calibri",
    color: "C7D2FE",
    bold: true,
    align: "center",
    valign: "middle"
  });

  // Footer bar
  slide.addShape(pptx.ShapeType.line, {
    x: 0.8,
    y: 7.0,
    w: 11.7,
    h: 0,
    line: { color: "E2E8F0", width: 1 }
  });
  slide.addText("TeamSync – Smart Team Collaboration & Project Management System | MCA Mini Project II", {
    x: 0.8,
    y: 7.05,
    w: 9.0,
    h: 0.3,
    fontSize: 9,
    fontFace: "Calibri",
    color: COLORS.mutedText
  });
  slide.addText("Anna University / RTC", {
    x: 10.0,
    y: 7.05,
    w: 2.5,
    h: 0.3,
    fontSize: 9,
    fontFace: "Calibri",
    color: COLORS.mutedText,
    align: "right"
  });
}

// ==========================================
// SLIDE 1: Title Slide
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.navy };

  // Decorative Accent bar
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: "100%",
    h: 0.15,
    fill: { color: COLORS.indigoLight }
  });

  // Subtitle / Course Badge
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 1.0,
    y: 0.8,
    w: 4.8,
    h: 0.42,
    rectRadius: 0.1,
    fill: { color: "1E1B4B" },
    line: { color: COLORS.indigo, width: 1.5 }
  });
  slide.addText("25CAP301 MINI PROJECT II  •  MCA 2026-2027", {
    x: 1.0,
    y: 0.8,
    w: 4.8,
    h: 0.42,
    fontSize: 10,
    fontFace: "Calibri",
    color: "A5B4FC",
    bold: true,
    align: "center",
    valign: "middle"
  });

  // Main Project Title
  slide.addText("TEAMSYNC", {
    x: 1.0,
    y: 1.45,
    w: 11.3,
    h: 1.0,
    fontSize: 44,
    fontFace: "Calibri",
    color: COLORS.white,
    bold: true,
    charSpacing: 2
  });

  slide.addText("Smart Team Collaboration and Project Management System", {
    x: 1.0,
    y: 2.45,
    w: 11.3,
    h: 0.6,
    fontSize: 20,
    fontFace: "Calibri",
    color: COLORS.cyan,
    bold: true
  });

  slide.addText("Real-Time, Offline-First Agile Workspace with Optimistic Concurrency Control", {
    x: 1.0,
    y: 3.05,
    w: 11.3,
    h: 0.45,
    fontSize: 13,
    fontFace: "Calibri",
    color: "94A3B8"
  });

  // Candidate Box
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 1.0,
    y: 3.9,
    w: 5.4,
    h: 2.6,
    rectRadius: 0.15,
    fill: { color: "1E293B" },
    line: { color: "334155", width: 1 }
  });
  slide.addText("CANDIDATE INFORMATION", {
    x: 1.3,
    y: 4.15,
    w: 4.8,
    h: 0.3,
    fontSize: 11,
    fontFace: "Calibri",
    color: COLORS.indigoLight,
    bold: true
  });
  slide.addText([
    { text: "Name: ", options: { bold: true, color: COLORS.white } },
    { text: "VIKRAM M S\n", options: { color: "E2E8F0" } },
    { text: "Register No: ", options: { bold: true, color: COLORS.white } },
    { text: "25205096\n", options: { color: "E2E8F0" } },
    { text: "Degree: ", options: { bold: true, color: COLORS.white } },
    { text: "Master of Computer Applications (MCA)\n", options: { color: "E2E8F0" } },
    { text: "Department: ", options: { bold: true, color: COLORS.white } },
    { text: "Dept. of Master of Computer Applications", options: { color: "E2E8F0" } }
  ], {
    x: 1.3,
    y: 4.55,
    w: 4.8,
    h: 1.7,
    fontSize: 11,
    fontFace: "Calibri",
    lineSpacingMultiple: 1.25
  });

  // Supervisor & Institution Box
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.9,
    y: 3.9,
    w: 5.4,
    h: 2.6,
    rectRadius: 0.15,
    fill: { color: "1E293B" },
    line: { color: "334155", width: 1 }
  });
  slide.addText("SUPERVISOR & INSTITUTION", {
    x: 7.2,
    y: 4.15,
    w: 4.8,
    h: 0.3,
    fontSize: 11,
    fontFace: "Calibri",
    color: COLORS.cyan,
    bold: true
  });
  slide.addText([
    { text: "Supervisor: ", options: { bold: true, color: COLORS.white } },
    { text: "Dr. K. ANURADHA, M.C.A., M.Phil., Ph.D.\n", options: { color: "E2E8F0" } },
    { text: "Designation: ", options: { bold: true, color: COLORS.white } },
    { text: "Professor & Director, Dept. of MCA\n", options: { color: "E2E8F0" } },
    { text: "Institution: ", options: { bold: true, color: COLORS.white } },
    { text: "Rathinam Technical Campus (Autonomous)\n", options: { color: "E2E8F0" } },
    { text: "Affiliation: ", options: { bold: true, color: COLORS.white } },
    { text: "Anna University, Chennai 600025", options: { color: "E2E8F0" } }
  ], {
    x: 7.2,
    y: 4.55,
    w: 4.8,
    h: 1.7,
    fontSize: 11,
    fontFace: "Calibri",
    lineSpacingMultiple: 1.25
  });
}

// ==========================================
// SLIDE 2: Abstract
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Overview & Motivation", "Abstract");

  // Problem Summary Callout
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.8,
    y: 1.3,
    w: 11.7,
    h: 1.05,
    rectRadius: 0.1,
    fill: { color: "EEF2FF" },
    line: { color: "C7D2FE", width: 1.2 }
  });
  slide.addText("Modern agile software teams face severe friction due to tool fragmentation (switching between Jira, Slack, Trello, and Drive), data loss during intermittent network disruptions, and destructive silent overwrites caused by unhandled 'last-write-wins' concurrency collisions.", {
    x: 1.1,
    y: 1.4,
    w: 11.1,
    h: 0.85,
    fontSize: 12,
    fontFace: "Calibri",
    color: COLORS.slateDark,
    lineSpacingMultiple: 1.2
  });

  // 3 Pillar Cards
  const cardData = [
    {
      title: "Live Drag-and-Drop Kanban",
      color: COLORS.indigo,
      bg: "F5F3FF",
      border: "DDD6FE",
      desc: "Sub-50ms real-time multi-client updates via Socket.IO bi-directional channels with live collaborator presence indicators."
    },
    {
      title: "Offline-First Resilience",
      color: COLORS.emerald,
      bg: "ECFDF5",
      border: "A7F3D0",
      desc: "Client-side PouchDB (IndexedDB) write pipeline ensures full read/write availability with zero network connectivity."
    },
    {
      title: "Optimistic Concurrency (OCC)",
      color: COLORS.rose,
      bg: "FFF1F2",
      border: "FECDD3",
      desc: "Deterministic integer versioning rejects stale updates with HTTP 409 and prompts an interactive side-by-side diff resolution."
    }
  ];

  cardData.forEach((c, idx) => {
    const x = 0.8 + idx * 4.0;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x,
      y: 2.6,
      w: 3.7,
      h: 2.2,
      rectRadius: 0.1,
      fill: { color: c.bg },
      line: { color: c.border, width: 1.5 }
    });
    slide.addText(c.title, {
      x: x + 0.25,
      y: 2.8,
      w: 3.2,
      h: 0.45,
      fontSize: 13,
      fontFace: "Calibri",
      color: c.color,
      bold: true
    });
    slide.addText(c.desc, {
      x: x + 0.25,
      y: 3.3,
      w: 3.2,
      h: 1.3,
      fontSize: 11,
      fontFace: "Calibri",
      color: COLORS.slateText,
      lineSpacingMultiple: 1.2
    });
  });

  // Bottom 2 Integration Cards
  const bottomCards = [
    {
      title: "Project-Scoped Team Chat & Files",
      desc: "Synchronous WebSocket communication drawer with persistent MongoDB history and Cloudinary task document attachments."
    },
    {
      title: "Workload & Productivity Analytics",
      desc: "Automated workload scoring recommending low-burden team members and executive KPI dashboards to avoid sprint bottlenecks."
    }
  ];

  bottomCards.forEach((b, idx) => {
    const x = 0.8 + idx * 6.0;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x,
      y: 5.05,
      w: 5.7,
      h: 1.65,
      rectRadius: 0.1,
      fill: { color: COLORS.white },
      line: { color: COLORS.cardBorder, width: 1 }
    });
    slide.addText(b.title, {
      x: x + 0.3,
      y: 5.2,
      w: 5.1,
      h: 0.35,
      fontSize: 12,
      fontFace: "Calibri",
      color: COLORS.navy,
      bold: true
    });
    slide.addText(b.desc, {
      x: x + 0.3,
      y: 5.55,
      w: 5.1,
      h: 0.95,
      fontSize: 11,
      fontFace: "Calibri",
      color: COLORS.mutedText,
      lineSpacingMultiple: 1.2
    });
  });
}

// ==========================================
// SLIDE 3: Existing System
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Literature Review", "Existing System");

  const systems = [
    {
      name: "Trello (Atlassian)",
      tag: "Visual Kanban Pioneer",
      color: "0284C7",
      bg: "F0F9FF",
      border: "BAE6FD",
      points: [
        "Popularized visual card-and-list task management.",
        "Simple drag-and-drop workflow with intuitive boards.",
        "Deficiencies: Lacks native real-time chat; requires paid Power-Ups for analytics; web mode provides only limited read-only offline capabilities."
      ]
    },
    {
      name: "Jira Software (Atlassian)",
      tag: "Enterprise Issue Tracker",
      color: "2563EB",
      bg: "EFF6FF",
      border: "BFDBFE",
      points: [
        "Industry standard for sprint backlogs and burndown metrics.",
        "Deep release management and enterprise governance.",
        "Deficiencies: Steep learning curve, heavy interface cognitive fatigue, slow response latency, expensive per-seat pricing, and rigid pessimistic field locks."
      ]
    },
    {
      name: "Asana",
      tag: "List & Timeline Platform",
      color: "D946EF",
      bg: "FDF4FF",
      border: "F5D0FE",
      points: [
        "Versatile views including lists, boards, and Gantt timelines.",
        "Flexible project templates and dependency tracking.",
        "Deficiencies: No native synchronous team chat (comments only); web client crashes without active network; silent last-write-wins overwriting."
      ]
    },
    {
      name: "ClickUp",
      tag: "Feature Aggregator",
      color: "7C3AED",
      bg: "F5F3FF",
      border: "DDD6FE",
      points: [
        "Combines tasks, whiteboards, docs, and chat into one suite.",
        "Broad feature scope designed to replace multiple SaaS apps.",
        "Deficiencies: Cluttered UX with high cognitive overload, excessive client RAM usage, inconsistent offline sync, and expensive subscription tiers."
      ]
    }
  ];

  systems.forEach((s, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.8 + col * 6.0;
    const y = 1.35 + row * 2.7;

    slide.addShape(pptx.ShapeType.roundRect, {
      x: x,
      y: y,
      w: 5.7,
      h: 2.5,
      rectRadius: 0.12,
      fill: { color: s.bg },
      line: { color: s.border, width: 1.5 }
    });

    slide.addText(s.name, {
      x: x + 0.3,
      y: y + 0.2,
      w: 3.5,
      h: 0.35,
      fontSize: 14,
      fontFace: "Calibri",
      color: s.color,
      bold: true
    });

    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 3.8,
      y: y + 0.2,
      w: 1.6,
      h: 0.3,
      rectRadius: 0.08,
      fill: { color: COLORS.white },
      line: { color: s.border, width: 1 }
    });
    slide.addText(s.tag, {
      x: x + 3.8,
      y: y + 0.2,
      w: 1.6,
      h: 0.3,
      fontSize: 8.5,
      fontFace: "Calibri",
      color: s.color,
      bold: true,
      align: "center",
      valign: "middle"
    });

    const bullets = s.points.map(p => ({ text: p, options: { bullet: true, color: COLORS.slateText } }));
    slide.addText(bullets, {
      x: x + 0.3,
      y: y + 0.65,
      w: 5.1,
      h: 1.7,
      fontSize: 10.5,
      fontFace: "Calibri",
      lineSpacingMultiple: 1.2
    });
  });
}

// ==========================================
// SLIDE 4: Drawbacks of the Existing System
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Problem Analysis", "Drawbacks of the Existing System");

  const drawbacks = [
    {
      num: "01",
      title: "Severe Tool Fragmentation & Context Switching",
      desc: "Teams juggle 3–4 disconnected tools for Kanban (Trello), chat (Slack), and files (Drive). Developers lose up to 20% of productive time switching context."
    },
    {
      num: "02",
      title: "Offline Data Vulnerability & Loss of Work",
      desc: "Standard web SPAs freeze or discard unsaved changes during network drops. Remote commuters and field developers cannot edit or create tasks without active Wi-Fi."
    },
    {
      num: "03",
      title: "Destructive 'Last-Write-Wins' Overwrite Collisions",
      desc: "When two team members update a task or column simultaneously, the server blindly persists the latest timestamp, silently overwriting earlier team contributions."
    },
    {
      num: "04",
      title: "Lack of Automated Workload Balancing",
      desc: "Task distribution relies on manual guesswork. Leads lack visibility into member bandwidth, leading to sprint delivery bottlenecks and employee burnout."
    },
    {
      num: "05",
      title: "Prohibitive Recurring SaaS Licensing Costs",
      desc: "Commercial platforms gate essential features (analytics, export, unlimited members) behind expensive tiers ($10–$25/user/month), pricing out startups and academia."
    }
  ];

  drawbacks.forEach((d, idx) => {
    const y = 1.35 + idx * 1.08;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: y,
      w: 11.7,
      h: 0.95,
      rectRadius: 0.08,
      fill: { color: COLORS.white },
      line: { color: "FECDD3", width: 1.2 }
    });

    // Number Box
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 1.0,
      y: y + 0.18,
      w: 0.65,
      h: 0.6,
      rectRadius: 0.06,
      fill: { color: "FFF1F2" },
      line: { color: COLORS.rose, width: 1 }
    });
    slide.addText(d.num, {
      x: 1.0,
      y: y + 0.18,
      w: 0.65,
      h: 0.6,
      fontSize: 12,
      fontFace: "Calibri",
      color: COLORS.rose,
      bold: true,
      align: "center",
      valign: "middle"
    });

    // Content
    slide.addText(d.title, {
      x: 1.85,
      y: y + 0.12,
      w: 10.4,
      h: 0.35,
      fontSize: 12,
      fontFace: "Calibri",
      color: COLORS.navy,
      bold: true
    });
    slide.addText(d.desc, {
      x: 1.85,
      y: y + 0.45,
      w: 10.4,
      h: 0.45,
      fontSize: 10.5,
      fontFace: "Calibri",
      color: COLORS.mutedText
    });
  });
}

// ==========================================
// SLIDE 5: Proposed System
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Solution Architecture", "Proposed System: TeamSync");

  // Vision Statement
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.8,
    y: 1.3,
    w: 11.7,
    h: 0.9,
    rectRadius: 0.1,
    fill: { color: "F0FDF4" },
    line: { color: "BBF7D0", width: 1.5 }
  });
  slide.addText("TeamSync delivers a unified, real-time, offline-first digital workspace combining visual task management, bi-directional team chat, automated deadline alerts, and capacity analytics with strict Optimistic Concurrency Control.", {
    x: 1.1,
    y: 1.4,
    w: 11.1,
    h: 0.7,
    fontSize: 11.5,
    fontFace: "Calibri",
    color: "166534",
    bold: true,
    lineSpacingMultiple: 1.2
  });

  const features = [
    {
      title: "Real-Time WebSocket Sync",
      desc: "Socket.IO event broadcasting ensures board-wide updates (card drag, edits, status) propagate within 18–35 ms across all connected team members."
    },
    {
      title: "True Offline-First Architecture",
      desc: "Client-side PouchDB (IndexedDB) write pipeline gives instant local execution (<5ms) and automatically reconciles changes when reconnected."
    },
    {
      title: "Optimistic Concurrency Control (OCC)",
      desc: "Integer-based version checks halt concurrent stale writes with HTTP 409 status and open an interactive side-by-side diff resolution dialog."
    },
    {
      title: "Project-Scoped Chat & Presence",
      desc: "Contextual team communication drawer linked directly to each project board, featuring persistent history and online collaborator indicators."
    },
    {
      title: "Intelligent Workload Balancing",
      desc: "Dynamic workload scoring analyzes active task burdens to suggest optimal assignees and avoid sprint delivery bottlenecks."
    },
    {
      title: "Task Document Attachments",
      desc: "Secure multi-format file management (PDF, Word, Excel, images, zip) backed by Cloudinary cloud storage and encrypted local disk fallback."
    }
  ];

  features.forEach((f, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 0.8 + col * 4.0;
    const y = 2.45 + row * 2.2;

    slide.addShape(pptx.ShapeType.roundRect, {
      x: x,
      y: y,
      w: 3.7,
      h: 2.0,
      rectRadius: 0.1,
      fill: { color: COLORS.white },
      line: { color: COLORS.cardBorder, width: 1 }
    });

    slide.addText(f.title, {
      x: x + 0.25,
      y: y + 0.2,
      w: 3.2,
      h: 0.4,
      fontSize: 12.5,
      fontFace: "Calibri",
      color: COLORS.indigo,
      bold: true
    });

    slide.addText(f.desc, {
      x: x + 0.25,
      y: y + 0.65,
      w: 3.2,
      h: 1.2,
      fontSize: 10.5,
      fontFace: "Calibri",
      color: COLORS.slateText,
      lineSpacingMultiple: 1.2
    });
  });
}

// ==========================================
// SLIDE 6: Advantages of the Proposed System
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Comparative Analysis", "Advantages of the Proposed System");

  // Comparison Table
  const headers = [
    { text: "EVALUATION PARAMETER", options: { bold: true, color: COLORS.white, fill: { color: COLORS.navy } } },
    { text: "EXISTING TOOLS (TRELLO / JIRA / ASANA)", options: { bold: true, color: COLORS.white, fill: { color: "475569" } } },
    { text: "TEAMSYNC (PROPOSED SYSTEM)", options: { bold: true, color: COLORS.white, fill: { color: COLORS.indigo } } }
  ];

  const rows = [
    [
      { text: "Real-Time Sync Latency", options: { bold: true } },
      { text: "Delayed polling or one-way webhooks (>3s)" },
      { text: "Sub-50ms bi-directional WebSockets (Socket.IO)", options: { bold: true, color: COLORS.emerald } }
    ],
    [
      { text: "Offline Capability", options: { bold: true } },
      { text: "Read-only or web application crashes completely" },
      { text: "Full Read/Write with In-Browser PouchDB (IndexedDB)", options: { bold: true, color: COLORS.emerald } }
    ],
    [
      { text: "Concurrent Mutation Safety", options: { bold: true } },
      { text: "Naive Last-Write-Wins (Silent data overwriting)" },
      { text: "OCC Integer Version Check + HTTP 409 Resolution Dialog", options: { bold: true, color: COLORS.emerald } }
    ],
    [
      { text: "Workspace Integration", options: { bold: true } },
      { text: "Fragmented across 3+ distinct paid subscriptions" },
      { text: "Unified Hub: Kanban + Chat + Files + Workload Charts", options: { bold: true, color: COLORS.emerald } }
    ],
    [
      { text: "Workload Balancing", options: { bold: true } },
      { text: "Manual guesswork by project manager" },
      { text: "Automated workload scoring recommending low-burden members", options: { bold: true, color: COLORS.emerald } }
    ],
    [
      { text: "Deadline Urgency Alerts", options: { bold: true } },
      { text: "Delayed batch emails with notification lag" },
      { text: "Real-time visual urgency badges + <24h In-App Alerts", options: { bold: true, color: COLORS.emerald } }
    ],
    [
      { text: "Licensing & Cost", options: { bold: true } },
      { text: "Expensive recurring monthly per-user SaaS fees ($10–$25)" },
      { text: "100% Open-Source Web Stack with Zero Licensing Costs", options: { bold: true, color: COLORS.emerald } }
    ]
  ];

  slide.addTable([headers, ...rows], {
    x: 0.8,
    y: 1.35,
    w: 11.7,
    colW: [2.5, 4.4, 4.8],
    rowH: 0.65,
    fontSize: 10,
    fontFace: "Calibri",
    color: COLORS.slateDark,
    align: "left",
    valign: "middle",
    border: { pt: 0.75, color: "CBD5E1" }
  });
}

// ==========================================
// SLIDE 7: System Configuration
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Technical Specifications", "System Configuration");

  // Hardware Box
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.8,
    y: 1.4,
    w: 5.7,
    h: 5.3,
    rectRadius: 0.12,
    fill: { color: COLORS.white },
    line: { color: "BAE6FD", width: 1.5 }
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 1.1,
    y: 1.65,
    w: 5.1,
    h: 0.45,
    rectRadius: 0.08,
    fill: { color: "F0F9FF" },
    line: { color: "7DD3FC", width: 1 }
  });
  slide.addText("💻 HARDWARE SPECIFICATIONS", {
    x: 1.1,
    y: 1.65,
    w: 5.1,
    h: 0.45,
    fontSize: 12,
    fontFace: "Calibri",
    color: "0369A1",
    bold: true,
    align: "center",
    valign: "middle"
  });

  slide.addText([
    { text: "Development & Server Environment:\n", options: { bold: true, color: COLORS.navy } },
    { text: "• Processor: ", options: { bold: true } },
    { text: "Intel Core i5 / AMD Ryzen 5 (2.4 GHz or higher)\n" },
    { text: "• System Memory: ", options: { bold: true } },
    { text: "8 GB RAM minimum (16 GB Recommended for Docker)\n" },
    { text: "• Storage: ", options: { bold: true } },
    { text: "256 GB SSD (Minimum 2 GB free disk space)\n" },
    { text: "• Network: ", options: { bold: true } },
    { text: "Standard Broadband / LAN connection (10 Mbps+)\n\n" },
    { text: "Client Access Device Requirements:\n", options: { bold: true, color: COLORS.navy } },
    { text: "• Device: ", options: { bold: true } },
    { text: "Any standard PC, Mac, Chromebook, tablet, or smartphone\n" },
    { text: "• Memory: ", options: { bold: true } },
    { text: "Minimum 2 GB RAM\n" },
    { text: "• Display: ", options: { bold: true } },
    { text: "1280x720 resolution or higher with responsive layout\n" },
    { text: "• Input: ", options: { bold: true } },
    { text: "Touch screen or standard mouse/keyboard\n" }
  ], {
    x: 1.1,
    y: 2.25,
    w: 5.1,
    h: 4.2,
    fontSize: 10.5,
    fontFace: "Calibri",
    color: COLORS.slateText,
    lineSpacingMultiple: 1.2
  });

  // Software Box
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.8,
    y: 1.4,
    w: 5.7,
    h: 5.3,
    rectRadius: 0.12,
    fill: { color: COLORS.white },
    line: { color: "DDD6FE", width: 1.5 }
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 7.1,
    y: 1.65,
    w: 5.1,
    h: 0.45,
    rectRadius: 0.08,
    fill: { color: "F5F3FF" },
    line: { color: "C4B5FD", width: 1 }
  });
  slide.addText("⚙️ SOFTWARE SPECIFICATIONS", {
    x: 7.1,
    y: 1.65,
    w: 5.1,
    h: 0.45,
    fontSize: 12,
    fontFace: "Calibri",
    color: COLORS.indigo,
    bold: true,
    align: "center",
    valign: "middle"
  });

  slide.addText([
    { text: "Operating System & Core Runtimes:\n", options: { bold: true, color: COLORS.navy } },
    { text: "• Operating System: ", options: { bold: true } },
    { text: "Windows 10/11, macOS Sequoia, or Ubuntu 22.04 LTS\n" },
    { text: "• Backend Runtime: ", options: { bold: true } },
    { text: "Node.js (v20+ / v24 LTS), Express.js 4.x\n\n" },
    { text: "Frontend Framework & Libraries:\n", options: { bold: true, color: COLORS.navy } },
    { text: "• Framework: ", options: { bold: true } },
    { text: "React 19 with Vite 6 Build Engine\n" },
    { text: "• Navigation: ", options: { bold: true } },
    { text: "React Router v7, Framer Motion, Lucide React\n" },
    { text: "• Offline DB: ", options: { bold: true } },
    { text: "PouchDB Browser (IndexedDB engine)\n\n" },
    { text: "Database, Real-Time & Security:\n", options: { bold: true, color: COLORS.navy } },
    { text: "• Database: ", options: { bold: true } },
    { text: "MongoDB v7.0/v8.0 with Mongoose ODM\n" },
    { text: "• Real-Time: ", options: { bold: true } },
    { text: "Socket.IO 4.x WebSockets\n" },
    { text: "• Security: ", options: { bold: true } },
    { text: "JWT, Bcrypt.js, Zod Schema Validation\n" },
    { text: "• Testing: ", options: { bold: true } },
    { text: "Vitest, RTL, Jest, Supertest, Postman\n" }
  ], {
    x: 7.1,
    y: 2.25,
    w: 5.1,
    h: 4.2,
    fontSize: 10.5,
    fontFace: "Calibri",
    color: COLORS.slateText,
    lineSpacingMultiple: 1.2
  });
}

// ==========================================
// SLIDE 8: Feasibility Study
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Viability Assessment", "Feasibility Study");

  const pillars = [
    {
      title: "1. Technical Feasibility",
      tag: "Robust Technology Stack",
      color: COLORS.indigo,
      bg: "EEF2FF",
      border: "C7D2FE",
      points: [
        "React 19 & Vite 6 provide rapid component rendering with sub-2s production bundle build times.",
        "Node.js asynchronous event loop effortlessly handles hundreds of concurrent Socket.IO channels.",
        "In-browser IndexedDB via PouchDB is natively supported across all modern web browsers without plugins.",
        "Decoupled REST and WebSocket layers ensure isolated scaling, high testability, and enterprise maintainability."
      ]
    },
    {
      title: "2. Operational Feasibility",
      tag: "Seamless User Adoption",
      color: COLORS.emerald,
      bg: "ECFDF5",
      border: "A7F3D0",
      points: [
        "Visual drag-and-drop Kanban workflow mirrors physical agile whiteboards with zero user retraining.",
        "Responsive horizontal SaaS layout ensures smooth operation across smartphones, tablets, and laptops.",
        "Eliminates tool-switching friction by bringing instant team chat and file attachments right into the board.",
        "Zero client-side installation footprint — operates instantly within any standard modern web browser."
      ]
    },
    {
      title: "3. Economic Feasibility",
      tag: "Maximum Cost Efficiency",
      color: COLORS.amber,
      bg: "FFFBEB",
      border: "FDE68A",
      points: [
        "Built 100% on open-source frameworks (MERN stack + Socket.IO + PouchDB) with zero licensing fees.",
        "Replaces 3–4 paid SaaS subscriptions (Trello, Slack, Dropbox), generating immense enterprise savings.",
        "Ultra-low operational infrastructure footprint deployable on free/affordable cloud tiers (Render, Vercel, Atlas).",
        "Generates exceptional return on investment (ROI) for startups, academic squads, and enterprise labs."
      ]
    }
  ];

  pillars.forEach((p, idx) => {
    const x = 0.8 + idx * 4.0;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x,
      y: 1.4,
      w: 3.7,
      h: 5.3,
      rectRadius: 0.12,
      fill: { color: p.bg },
      line: { color: p.border, width: 1.5 }
    });

    slide.addText(p.title, {
      x: x + 0.25,
      y: 1.65,
      w: 3.2,
      h: 0.35,
      fontSize: 13,
      fontFace: "Calibri",
      color: p.color,
      bold: true
    });

    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.25,
      y: 2.05,
      w: 3.2,
      h: 0.3,
      rectRadius: 0.06,
      fill: { color: COLORS.white },
      line: { color: p.border, width: 1 }
    });
    slide.addText(p.tag, {
      x: x + 0.25,
      y: 2.05,
      w: 3.2,
      h: 0.3,
      fontSize: 9,
      fontFace: "Calibri",
      color: p.color,
      bold: true,
      align: "center",
      valign: "middle"
    });

    const bullets = p.points.map(pt => ({ text: pt, options: { bullet: true, color: COLORS.slateText } }));
    slide.addText(bullets, {
      x: x + 0.25,
      y: 2.5,
      w: 3.2,
      h: 4.0,
      fontSize: 10,
      fontFace: "Calibri",
      lineSpacingMultiple: 1.25
    });
  });
}

// ==========================================
// SLIDE 9: Methodology
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Engineering Process", "Methodology: Iterative Agile Scrum");

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.8,
    y: 1.3,
    w: 11.7,
    h: 0.65,
    rectRadius: 0.08,
    fill: { color: "F1F5F9" },
    line: { color: "CBD5E1", width: 1 }
  });
  slide.addText("TeamSync was developed following an Iterative Agile Scrum Methodology across 8 structured sprint phases, ensuring continuous integration, test-driven validation, and evolutionary refinement.", {
    x: 1.0,
    y: 1.35,
    w: 11.3,
    h: 0.55,
    fontSize: 11,
    fontFace: "Calibri",
    color: COLORS.navy,
    bold: true
  });

  const phases = [
    { num: "Phase 1", title: "Domain & Schema Modeling", desc: "Designed Mongoose collections (Users, Boards, Tasks, Chat) with integer OCC version tracking." },
    { num: "Phase 2", title: "REST & Sockets Backend", desc: "Layered Controller-Service-Repository architecture with Zod schemas and JWT auth middleware." },
    { num: "Phase 3", title: "React 19 SPA & State", desc: "Modular Context architecture (AuthContext, BoardsContext, TasksContext, SocketContext)." },
    { num: "Phase 4", title: "Socket.IO Real-Time Rooms", desc: "Bi-directional event dispatching scoped dynamically to board:<boardId> rooms with user presence." },
    { num: "Phase 5", title: "Offline PouchDB Engine", desc: "Client-side IndexedDB persistence, background sync queues, and change-feed reconciliation." },
    { num: "Phase 6", title: "OCC Concurrency Engine", desc: "Version verification on task mutations with HTTP 409 conflict detection and visual diff modals." },
    { num: "Phase 7", title: "SaaS UI Modernization", desc: "Horizontal sticky header, theme switching tokens, mobile responsive drawer, and Lucide icons." },
    { num: "Phase 8", title: "Automated Verification", desc: "14 backend test suites (111 unit/integration tests) and 10 frontend Vitest test suites (26 suites)." }
  ];

  phases.forEach((ph, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const x = 0.8 + col * 3.0;
    const y = 2.15 + row * 2.35;

    slide.addShape(pptx.ShapeType.roundRect, {
      x: x,
      y: y,
      w: 2.8,
      h: 2.15,
      rectRadius: 0.1,
      fill: { color: COLORS.white },
      line: { color: COLORS.cardBorder, width: 1.2 }
    });

    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.15,
      y: y + 0.15,
      w: 1.1,
      h: 0.3,
      rectRadius: 0.06,
      fill: { color: idx >= 4 ? "ECFDF5" : "EEF2FF" },
      line: { color: idx >= 4 ? COLORS.emerald : COLORS.indigo, width: 1 }
    });
    slide.addText(ph.num, {
      x: x + 0.15,
      y: y + 0.15,
      w: 1.1,
      h: 0.3,
      fontSize: 9,
      fontFace: "Calibri",
      color: idx >= 4 ? COLORS.emerald : COLORS.indigo,
      bold: true,
      align: "center",
      valign: "middle"
    });

    slide.addText(ph.title, {
      x: x + 0.15,
      y: y + 0.52,
      w: 2.5,
      h: 0.45,
      fontSize: 11,
      fontFace: "Calibri",
      color: COLORS.navy,
      bold: true
    });

    slide.addText(ph.desc, {
      x: x + 0.15,
      y: y + 1.0,
      w: 2.5,
      h: 1.0,
      fontSize: 9.5,
      fontFace: "Calibri",
      color: COLORS.mutedText,
      lineSpacingMultiple: 1.15
    });
  });
}

// ==========================================
// SLIDE 10: Block Diagram / Architecture
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "System Architecture", "Block Diagram / Architecture");

  // Tier 1: Presentation
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.8,
    y: 1.35,
    w: 11.7,
    h: 1.45,
    rectRadius: 0.1,
    fill: { color: "EFF6FF" },
    line: { color: "93C5FD", width: 1.5 }
  });
  slide.addText("TIER 1: PRESENTATION LAYER (React 19 Single Page Application)", {
    x: 1.1,
    y: 1.45,
    w: 11.1,
    h: 0.3,
    fontSize: 12,
    fontFace: "Calibri",
    color: "1D4ED8",
    bold: true
  });
  slide.addText("• Interactive Kanban Board (Framer Motion drag-and-drop animations & task card state)\n• Local PouchDB Store (In-browser IndexedDB write pipeline with sub-5ms optimistic latency)\n• Socket.IO Client (Bi-directional real-time event subscriptions, presence updates, and project chat drawer)", {
    x: 1.1,
    y: 1.8,
    w: 11.1,
    h: 0.9,
    fontSize: 10.5,
    fontFace: "Calibri",
    color: COLORS.slateText,
    lineSpacingMultiple: 1.2
  });

  // Connecting Arrow 1
  slide.addShape(pptx.ShapeType.downArrow, {
    x: 6.35,
    y: 2.85,
    w: 0.6,
    h: 0.35,
    fill: { color: COLORS.indigo },
    line: { color: COLORS.indigo, width: 0 }
  });
  slide.addText("REST API (HTTP/JSON) & WebSockets (Socket.IO)", {
    x: 7.1,
    y: 2.88,
    w: 4.5,
    h: 0.3,
    fontSize: 9,
    fontFace: "Calibri",
    color: COLORS.indigo,
    bold: true
  });

  // Tier 2: Application Services
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.8,
    y: 3.25,
    w: 11.7,
    h: 1.7,
    rectRadius: 0.1,
    fill: { color: "F5F3FF" },
    line: { color: "C4B5FD", width: 1.5 }
  });
  slide.addText("TIER 2: APPLICATION SERVICES LAYER (Node.js & Express.js Unified Server)", {
    x: 1.1,
    y: 3.35,
    w: 11.1,
    h: 0.3,
    fontSize: 12,
    fontFace: "Calibri",
    color: COLORS.indigo,
    bold: true
  });
  slide.addText("• Auth & Security Services: JWT stateless token verification, bcrypt hashing, and RBAC role middleware\n• Validation & Business Engine: Zod schema validation, board lifecycle services, and smart workload scoring\n• Real-Time Socket Engine: Dynamic room scoping (board:<id>), connection monitoring, and event broadcasts\n• Concurrency Control (OCC): Integer version validation rejecting stale mutations with HTTP 409 status", {
    x: 1.1,
    y: 3.7,
    w: 11.1,
    h: 1.15,
    fontSize: 10.5,
    fontFace: "Calibri",
    color: COLORS.slateText,
    lineSpacingMultiple: 1.2
  });

  // Connecting Arrow 2
  slide.addShape(pptx.ShapeType.downArrow, {
    x: 6.35,
    y: 5.0,
    w: 0.6,
    h: 0.35,
    fill: { color: COLORS.emerald },
    line: { color: COLORS.emerald, width: 0 }
  });
  slide.addText("Mongoose ODM Data Access Pipeline", {
    x: 7.1,
    y: 5.03,
    w: 4.5,
    h: 0.3,
    fontSize: 9,
    fontFace: "Calibri",
    color: COLORS.emerald,
    bold: true
  });

  // Tier 3: Persistence
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.8,
    y: 5.4,
    w: 11.7,
    h: 1.35,
    rectRadius: 0.1,
    fill: { color: "ECFDF5" },
    line: { color: "6EE7B7", width: 1.5 }
  });
  slide.addText("TIER 3: DATA PERSISTENCE & STORAGE LAYER", {
    x: 1.1,
    y: 5.5,
    w: 11.1,
    h: 0.3,
    fontSize: 12,
    fontFace: "Calibri",
    color: "047857",
    bold: true
  });
  slide.addText("• MongoDB Database: Replica sets managing Users, Boards, Tasks (with OCC integer version), ChatMessages, and Notifications\n• Cloud & Local Asset Storage: Cloudinary cloud media storage CDN with automated encrypted local disk fallback", {
    x: 1.1,
    y: 5.85,
    w: 11.1,
    h: 0.8,
    fontSize: 10.5,
    fontFace: "Calibri",
    color: COLORS.slateText,
    lineSpacingMultiple: 1.2
  });
}

// ==========================================
// SLIDE 11: DFD / ER / Use Case Diagram
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "System Modeling & Workflows", "Data Flow (DFD), ER & Use Case Diagrams");

  // DFD Card
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.8,
    y: 1.4,
    w: 3.7,
    h: 5.3,
    rectRadius: 0.12,
    fill: { color: COLORS.white },
    line: { color: "BAE6FD", width: 1.5 }
  });
  slide.addText("📊 DATA FLOW DIAGRAMS", {
    x: 1.05,
    y: 1.65,
    w: 3.2,
    h: 0.35,
    fontSize: 12,
    fontFace: "Calibri",
    color: "0284C7",
    bold: true
  });
  slide.addText([
    { text: "DFD Level 0 (Context Level):\n", options: { bold: true, color: COLORS.navy } },
    { text: "• External Actors: Project Owner & Team Members\n" },
    { text: "• Inputs: Auth credentials, task mutations, file uploads, chat messages\n" },
    { text: "• Central Process: TeamSync Core System\n" },
    { text: "• Outputs: Real-time board broadcasts, metrics, conflict alerts, sync feeds\n\n" },
    { text: "DFD Level 1 Sub-Processes:\n", options: { bold: true, color: COLORS.navy } },
    { text: "• 1.0 User Authentication & JWT\n" },
    { text: "• 2.0 Board & Column Workflow\n" },
    { text: "• 3.0 Task Operations & OCC Engine\n" },
    { text: "• 4.0 Real-Time Chat & Sockets\n" },
    { text: "• 5.0 Workload & Velocity Metrics\n" },
    { text: "• 6.0 Offline Queue Reconciliation\n" }
  ], {
    x: 1.05,
    y: 2.1,
    w: 3.2,
    h: 4.4,
    fontSize: 9.8,
    fontFace: "Calibri",
    color: COLORS.slateText,
    lineSpacingMultiple: 1.2
  });

  // Use Case Card
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 4.8,
    y: 1.4,
    w: 3.7,
    h: 5.3,
    rectRadius: 0.12,
    fill: { color: COLORS.white },
    line: { color: "C4B5FD", width: 1.5 }
  });
  slide.addText("👤 USE CASE MODEL", {
    x: 5.05,
    y: 1.65,
    w: 3.2,
    h: 0.35,
    fontSize: 12,
    fontFace: "Calibri",
    color: COLORS.indigo,
    bold: true
  });
  slide.addText([
    { text: "Actor: Board Owner (Admin):\n", options: { bold: true, color: COLORS.navy } },
    { text: "• Create & Configure Project Boards\n" },
    { text: "• Add, Rename, or Reorder Columns\n" },
    { text: "• Invite & Manage Member Roles\n" },
    { text: "• Access Workspace & Team Analytics\n" },
    { text: "• Archive / Delete Project Boards\n\n" },
    { text: "Actor: Team Member (Collaborator):\n", options: { bold: true, color: COLORS.navy } },
    { text: "• Drag & Drop Kanban Task Cards\n" },
    { text: "• View Assigned 'My Tasks' Aggregator\n" },
    { text: "• Send Real-Time Project Chat Messages\n" },
    { text: "• Upload Multi-Format Attachments\n" },
    { text: "• Resolve OCC Conflict Banners\n" },
    { text: "• Perform Work Offline Seamlessly\n" }
  ], {
    x: 5.05,
    y: 2.1,
    w: 3.2,
    h: 4.4,
    fontSize: 9.8,
    fontFace: "Calibri",
    color: COLORS.slateText,
    lineSpacingMultiple: 1.2
  });

  // ER Diagram Card
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.8,
    y: 1.4,
    w: 3.7,
    h: 5.3,
    rectRadius: 0.12,
    fill: { color: COLORS.white },
    line: { color: "6EE7B7", width: 1.5 }
  });
  slide.addText("🗄️ ENTITY-RELATIONSHIP (ER)", {
    x: 9.05,
    y: 1.65,
    w: 3.2,
    h: 0.35,
    fontSize: 12,
    fontFace: "Calibri",
    color: COLORS.emerald,
    bold: true
  });
  slide.addText([
    { text: "Collection Relationships:\n", options: { bold: true, color: COLORS.navy } },
    { text: "• User (1) ── (N) Board (as Owner)\n" },
    { text: "• Board (N) ── (M) User (as Members)\n" },
    { text: "• Board (1) ── (N) Task (Contains)\n" },
    { text: "• User (1) ── (N) Task (Assigned To)\n" },
    { text: "• Task (1) ── (N) Attachment (Embedded)\n" },
    { text: "• Board (1) ── (N) ChatMessage (Logs)\n" },
    { text: "• User (1) ── (N) Notification (Alerts)\n\n" },
    { text: "Key Entity Schema Keys:\n", options: { bold: true, color: COLORS.navy } },
    { text: "• Users: _id, email, passwordHash\n" },
    { text: "• Boards: _id, ownerId, columns[]\n" },
    { text: "• Tasks: _id, boardId, version (OCC)\n" },
    { text: "• Messages: _id, boardId, senderId\n" }
  ], {
    x: 9.05,
    y: 2.1,
    w: 3.2,
    h: 4.4,
    fontSize: 9.8,
    fontFace: "Calibri",
    color: COLORS.slateText,
    lineSpacingMultiple: 1.2
  });
}

// ==========================================
// SLIDE 12: Module Description
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Subsystem Architecture", "Module Description");

  const modules = [
    {
      title: "1. Authentication & Security Module",
      desc: "Stateless JWT token verification, HTTP-only cookie support, bcrypt password salt hashing, and role-based permissions distinguishing board owners from members."
    },
    {
      title: "2. Interactive Live Kanban Module",
      desc: "Framer Motion drag-and-drop workflow with column management, real-time presence indicators, deadline urgency badges, and quick assignee filters."
    },
    {
      title: "3. Optimistic Concurrency (OCC) Module",
      desc: "Strict integer version verification. If a stale update is detected, server rejects with HTTP 409 and presents an interactive side-by-side diff resolution modal."
    },
    {
      title: "4. Offline Replication & Sync Module",
      desc: "Client writes directly to in-browser PouchDB (IndexedDB). Background worker detects connectivity state, queues changes, and automatically synchronizes with MongoDB."
    },
    {
      title: "5. Real-Time Chat & Presence Module",
      desc: "Socket.IO rooms scoped strictly per board (board:<id>), persistent message history in MongoDB, typing indicators, and online presence avatars."
    },
    {
      title: "6. Workload Analytics & Document Module",
      desc: "Automated workload scoring recommending optimal assignees, executive KPI dashboard, and Cloudinary multi-format task attachments (PDF, docx, xlsx, images)."
    }
  ];

  modules.forEach((m, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.8 + col * 6.0;
    const y = 1.4 + row * 1.8;

    slide.addShape(pptx.ShapeType.roundRect, {
      x: x,
      y: y,
      w: 5.7,
      h: 1.6,
      rectRadius: 0.1,
      fill: { color: COLORS.white },
      line: { color: COLORS.cardBorder, width: 1.2 }
    });

    slide.addText(m.title, {
      x: x + 0.3,
      y: y + 0.18,
      w: 5.1,
      h: 0.35,
      fontSize: 12.5,
      fontFace: "Calibri",
      color: COLORS.indigo,
      bold: true
    });

    slide.addText(m.desc, {
      x: x + 0.3,
      y: y + 0.58,
      w: 5.1,
      h: 0.9,
      fontSize: 10.5,
      fontFace: "Calibri",
      color: COLORS.slateText,
      lineSpacingMultiple: 1.2
    });
  });
}

// ==========================================
// SLIDE 13: Database Design
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Data Schema Architecture", "Database Design");

  // Tasks Collection Table
  slide.addText("TASKS COLLECTION SCHEMA (Core OCC Entity)", {
    x: 0.8,
    y: 1.35,
    w: 5.7,
    h: 0.3,
    fontSize: 11,
    fontFace: "Calibri",
    color: COLORS.indigo,
    bold: true
  });

  const taskHeaders = [
    { text: "FIELD", options: { bold: true, color: COLORS.white, fill: { color: COLORS.navy } } },
    { text: "DATA TYPE", options: { bold: true, color: COLORS.white, fill: { color: COLORS.navy } } },
    { text: "CONSTRAINTS / DESCRIPTION", options: { bold: true, color: COLORS.white, fill: { color: COLORS.navy } } }
  ];

  const taskRows = [
    [{ text: "_id", options: { bold: true } }, { text: "ObjectId" }, { text: "Primary Key (Auto-generated)" }],
    [{ text: "boardId", options: { bold: true } }, { text: "ObjectId" }, { text: "Foreign Key referencing Boards" }],
    [{ text: "columnId", options: { bold: true } }, { text: "String" }, { text: "Identifier of active Kanban column" }],
    [{ text: "title", options: { bold: true } }, { text: "String" }, { text: "Task Title (Zod validated string)" }],
    [{ text: "priority", options: { bold: true } }, { text: "String" }, { text: "Enum: low | medium | high | urgent" }],
    [{ text: "assigneeId", options: { bold: true } }, { text: "ObjectId" }, { text: "Foreign Key referencing Users" }],
    [{ text: "version", options: { bold: true, color: COLORS.rose } }, { text: "Number", options: { color: COLORS.rose } }, { text: "OCC Integer Counter (Increments on update)", options: { bold: true, color: COLORS.rose } }],
    [{ text: "dueDate", options: { bold: true } }, { text: "Date" }, { text: "Deadline date for urgency alerts" }],
    [{ text: "attachments", options: { bold: true } }, { text: "Array[Obj]" }, { text: "Metadata: url, name, size, type" }]
  ];

  slide.addTable([taskHeaders, ...taskRows], {
    x: 0.8,
    y: 1.7,
    w: 5.7,
    colW: [1.2, 1.2, 3.3],
    rowH: 0.52,
    fontSize: 9.5,
    fontFace: "Calibri",
    color: COLORS.slateDark,
    align: "left",
    valign: "middle",
    border: { pt: 0.5, color: "CBD5E1" }
  });

  // Supporting Collections Box
  slide.addText("SUPPORTING MONGOOSE COLLECTIONS", {
    x: 6.8,
    y: 1.35,
    w: 5.7,
    h: 0.3,
    fontSize: 11,
    fontFace: "Calibri",
    color: COLORS.emerald,
    bold: true
  });

  const supportingCollections = [
    {
      name: "Users Collection",
      desc: "Stores registered credentials. Fields: _id, name, email (unique index), passwordHash (bcrypt), avatarUrl, createdAt."
    },
    {
      name: "Boards Collection",
      desc: "Stores project workspaces. Fields: _id, title, description, ownerId (ref Users), members (array of refs), columns (array of {id, title, order})."
    },
    {
      name: "ChatMessages Collection",
      desc: "Stores persistent team chat history. Fields: _id, boardId (ref), senderId (ref), message, attachments, timestamp."
    },
    {
      name: "Notifications & Activities",
      desc: "Audit log and alerts. Fields: userId (ref), type (INVITE, DEADLINE), title, read status, timestamp (<24h deadline triggers)."
    }
  ];

  supportingCollections.forEach((sc, idx) => {
    const y = 1.7 + idx * 1.28;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.8,
      y: y,
      w: 5.7,
      h: 1.15,
      rectRadius: 0.08,
      fill: { color: COLORS.white },
      line: { color: COLORS.cardBorder, width: 1 }
    });
    slide.addText(sc.name, {
      x: 7.05,
      y: y + 0.15,
      w: 5.2,
      h: 0.3,
      fontSize: 11.5,
      fontFace: "Calibri",
      color: COLORS.navy,
      bold: true
    });
    slide.addText(sc.desc, {
      x: 7.05,
      y: y + 0.48,
      w: 5.2,
      h: 0.6,
      fontSize: 10,
      fontFace: "Calibri",
      color: COLORS.mutedText,
      lineSpacingMultiple: 1.15
    });
  });
}

// ==========================================
// SLIDE 14: Results and Discussion
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Testing & Benchmarks", "Results and Discussion");

  // 4 Top KPI Stat Cards
  const stats = [
    { val: "18–35 ms", label: "Socket Broadcast Latency", color: COLORS.indigo },
    { val: "< 5 ms", label: "Local PouchDB Write Latency", color: COLORS.emerald },
    { val: "219 kB", label: "Gzipped Bundle Size (Vite 6)", color: "0284C7" },
    { val: "100%", label: "OCC Collision Detection Rate", color: COLORS.rose }
  ];

  stats.forEach((st, idx) => {
    const x = 0.8 + idx * 3.0;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x,
      y: 1.4,
      w: 2.7,
      h: 1.4,
      rectRadius: 0.1,
      fill: { color: COLORS.white },
      line: { color: COLORS.cardBorder, width: 1.2 }
    });

    slide.addText(st.val, {
      x: x,
      y: 1.55,
      w: 2.7,
      h: 0.6,
      fontSize: 22,
      fontFace: "Calibri",
      color: st.color,
      bold: true,
      align: "center"
    });

    slide.addText(st.label, {
      x: x,
      y: 2.15,
      w: 2.7,
      h: 0.45,
      fontSize: 9.5,
      fontFace: "Calibri",
      color: COLORS.mutedText,
      bold: true,
      align: "center"
    });
  });

  // Automated Testing Details
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.8,
    y: 3.1,
    w: 5.7,
    h: 3.6,
    rectRadius: 0.1,
    fill: { color: COLORS.white },
    line: { color: "BAE6FD", width: 1.2 }
  });
  slide.addText("🧪 AUTOMATED TEST SUITE COVERAGE", {
    x: 1.05,
    y: 3.3,
    w: 5.2,
    h: 0.35,
    fontSize: 12,
    fontFace: "Calibri",
    color: "0284C7",
    bold: true
  });
  slide.addText([
    { text: "Backend Testing (Jest & Supertest):\n", options: { bold: true, color: COLORS.navy } },
    { text: "• 14 test suites, 111 unit & integration tests passing (100%)\n" },
    { text: "• Full coverage of JWT auth, Zod validation, and Socket events\n" },
    { text: "• OCC concurrent conflict race condition tests pass deterministically\n\n" },
    { text: "Frontend Testing (Vitest & RTL):\n", options: { bold: true, color: COLORS.navy } },
    { text: "• 10 test suites, 26 Vitest test suites passing (100%)\n" },
    { text: "• Verified drag-and-drop Kanban cards, presence, and chat drawers\n" },
    { text: "• Validated offline PouchDB sync loops and conflict resolution modals" }
  ], {
    x: 1.05,
    y: 3.7,
    w: 5.2,
    h: 2.8,
    fontSize: 10,
    fontFace: "Calibri",
    color: COLORS.slateText,
    lineSpacingMultiple: 1.2
  });

  // Performance Benchmarking
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.8,
    y: 3.1,
    w: 5.7,
    h: 3.6,
    rectRadius: 0.1,
    fill: { color: COLORS.white },
    line: { color: "C4B5FD", width: 1.2 }
  });
  slide.addText("⚡ OPERATIONAL PERFORMANCE", {
    x: 7.05,
    y: 3.3,
    w: 5.2,
    h: 0.35,
    fontSize: 12,
    fontFace: "Calibri",
    color: COLORS.indigo,
    bold: true
  });
  slide.addText([
    { text: "Build & Runtime Performance:\n", options: { bold: true, color: COLORS.navy } },
    { text: "• Vite 6 build completed in 1.91 seconds (2,329 modules transformed)\n" },
    { text: "• Total gzipped client bundle size: 219.05 kB\n" },
    { text: "• Average REST API round-trip: 22 ms to 48 ms under standard load\n\n" },
    { text: "Concurrency & Stress Resilience:\n", options: { bold: true, color: COLORS.navy } },
    { text: "• 100% detection of concurrent write collisions via HTTP 409 status\n" },
    { text: "• Zero memory leaks detected across Socket room connection lifecycles\n" },
    { text: "• Background sync recovers reliably after simulated network cutoffs" }
  ], {
    x: 7.05,
    y: 3.7,
    w: 5.2,
    h: 2.8,
    fontSize: 10,
    fontFace: "Calibri",
    color: COLORS.slateText,
    lineSpacingMultiple: 1.2
  });
}

// ==========================================
// SLIDE 15: Conclusion
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Project Summary", "Conclusion");

  // Summary Banner
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.8,
    y: 1.35,
    w: 11.7,
    h: 0.95,
    rectRadius: 0.1,
    fill: { color: "F0FDF4" },
    line: { color: "BBF7D0", width: 1.5 }
  });
  slide.addText("TeamSync successfully delivers a resilient, real-time, offline-first agile team collaboration and project management system fulfilling all academic and technical requirements of the Master of Computer Applications (MCA) curriculum.", {
    x: 1.1,
    y: 1.45,
    w: 11.1,
    h: 0.75,
    fontSize: 12,
    fontFace: "Calibri",
    color: "166534",
    bold: true,
    lineSpacingMultiple: 1.2
  });

  const achievements = [
    {
      title: "Elimination of Tool Fragmentation",
      desc: "Successfully consolidated visual Kanban task tracking, contextual team chat, document sharing, and sprint workload analytics into a single responsive web interface."
    },
    {
      title: "Guaranteed Offline Availability",
      desc: "Delivered continuous local read/write capabilities powered by in-browser IndexedDB (PouchDB), ensuring users never lose unsaved edits during network disruptions."
    },
    {
      title: "Deterministic Concurrency Safety",
      desc: "Replaced unpredictable 'last-write-wins' overwriting with strict integer-based Optimistic Concurrency Control and an intuitive side-by-side conflict resolution modal."
    },
    {
      title: "Production-Grade Engineering Quality",
      desc: "Achieved 100% pass rates across 14 backend test suites (111 tests) and 10 frontend test suites (26 suites), establishing an enterprise-ready code standard."
    }
  ];

  achievements.forEach((a, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.8 + col * 6.0;
    const y = 2.55 + row * 2.1;

    slide.addShape(pptx.ShapeType.roundRect, {
      x: x,
      y: y,
      w: 5.7,
      h: 1.9,
      rectRadius: 0.1,
      fill: { color: COLORS.white },
      line: { color: COLORS.cardBorder, width: 1.2 }
    });

    slide.addText(a.title, {
      x: x + 0.3,
      y: y + 0.2,
      w: 5.1,
      h: 0.35,
      fontSize: 13,
      fontFace: "Calibri",
      color: COLORS.indigo,
      bold: true
    });

    slide.addText(a.desc, {
      x: x + 0.3,
      y: y + 0.6,
      w: 5.1,
      h: 1.15,
      fontSize: 11,
      fontFace: "Calibri",
      color: COLORS.slateText,
      lineSpacingMultiple: 1.2
    });
  });
}

// ==========================================
// SLIDE 16: Future Enhancement
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Strategic Roadmap", "Future Enhancement");

  const enhancements = [
    {
      num: "01",
      title: "AI-Driven Smart Task Allocation",
      desc: "Machine-learning algorithms analyzing historical sprint velocity, task complexity, and individual member skills to predict completion dates and recommend optimal assignees."
    },
    {
      num: "02",
      title: "Multi-Channel Automated Escalation Alerts",
      desc: "Automated SMS, WhatsApp, and Web Push notifications triggering when sprint blocker deadlines approach (<6 hours) or critical review gates are pending."
    },
    {
      num: "03",
      title: "In-Browser Document Preview & Markup",
      desc: "WebAssembly-powered document annotation tool allowing team members to highlight, comment, and draw directly on attached PDF, Word, and design files."
    },
    {
      num: "04",
      title: "Decentralized Peer-to-Peer CouchDB Mesh",
      desc: "Distributed multi-master synchronization enabling edge clusters and air-gapped engineering networks to sync peer-to-peer without central server dependencies."
    },
    {
      num: "05",
      title: "Integrated WebRTC Audio/Video Breakout Rooms",
      desc: "One-click peer-to-peer audio and video huddle calls directly inside project boards, eliminating the need for external Zoom or Google Meet links."
    }
  ];

  enhancements.forEach((e, idx) => {
    const y = 1.35 + idx * 1.08;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: y,
      w: 11.7,
      h: 0.95,
      rectRadius: 0.08,
      fill: { color: COLORS.white },
      line: { color: "DDD6FE", width: 1.2 }
    });

    // Number Box
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 1.0,
      y: y + 0.18,
      w: 0.65,
      h: 0.6,
      rectRadius: 0.06,
      fill: { color: "F5F3FF" },
      line: { color: COLORS.indigo, width: 1 }
    });
    slide.addText(e.num, {
      x: 1.0,
      y: y + 0.18,
      w: 0.65,
      h: 0.6,
      fontSize: 12,
      fontFace: "Calibri",
      color: COLORS.indigo,
      bold: true,
      align: "center",
      valign: "middle"
    });

    // Content
    slide.addText(e.title, {
      x: 1.85,
      y: y + 0.12,
      w: 10.4,
      h: 0.35,
      fontSize: 12,
      fontFace: "Calibri",
      color: COLORS.navy,
      bold: true
    });
    slide.addText(e.desc, {
      x: 1.85,
      y: y + 0.45,
      w: 10.4,
      h: 0.45,
      fontSize: 10.5,
      fontFace: "Calibri",
      color: COLORS.mutedText
    });
  });
}

// ==========================================
// SLIDE 17: References
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.lightBg };
  addSlideHeader(slide, "Academic Bibliography", "References");

  const refs = [
    {
      num: "[1]",
      text: "React 19 Official Documentation, Meta Platforms, Inc., 2026. [Online]. Available: https://react.dev"
    },
    {
      num: "[2]",
      text: "Vite: Next Generation Frontend Tooling, 2026. [Online]. Available: https://vitejs.dev"
    },
    {
      num: "[3]",
      text: "Node.js v24 LTS Runtime Architecture & OpenJS Foundation Guidelines, 2026. [Online]. Available: https://nodejs.org"
    },
    {
      num: "[4]",
      text: "Socket.IO: Bidirectional Event-Based Real-Time Communication Engine, 2026. [Online]. Available: https://socket.io"
    },
    {
      num: "[5]",
      text: "Kleppmann, M., Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems, Sebastopol, CA: O'Reilly Media, 2017."
    },
    {
      num: "[6]",
      text: "Fowler, M., Patterns of Enterprise Application Architecture, Boston, MA: Addison-Wesley Professional, 2002."
    },
    {
      num: "[7]",
      text: "MongoDB Documentation & Mongoose Object Data Modeling Guides, MongoDB Inc., 2026. [Online]. Available: https://mongoosejs.com"
    },
    {
      num: "[8]",
      text: "Sommerville, I., Software Engineering, 10th ed., Boston, MA: Pearson Education, 2015."
    }
  ];

  refs.forEach((r, idx) => {
    const y = 1.35 + idx * 0.68;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: y,
      w: 11.7,
      h: 0.58,
      rectRadius: 0.06,
      fill: { color: COLORS.white },
      line: { color: COLORS.cardBorder, width: 0.8 }
    });

    slide.addText(r.num, {
      x: 1.0,
      y: y + 0.1,
      w: 0.5,
      h: 0.38,
      fontSize: 10,
      fontFace: "Calibri",
      color: COLORS.indigo,
      bold: true
    });

    slide.addText(r.text, {
      x: 1.6,
      y: y + 0.1,
      w: 10.7,
      h: 0.38,
      fontSize: 10,
      fontFace: "Calibri",
      color: COLORS.slateText
    });
  });
}

// ==========================================
// SLIDE 18: Thank You
// ==========================================
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.navy };

  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: "100%",
    h: 0.15,
    fill: { color: COLORS.emerald }
  });

  slide.addText("THANK YOU!", {
    x: 1.0,
    y: 1.4,
    w: 11.3,
    h: 1.0,
    fontSize: 48,
    fontFace: "Calibri",
    color: COLORS.white,
    bold: true,
    align: "center",
    charSpacing: 2
  });

  slide.addText("Questions & Discussion", {
    x: 1.0,
    y: 2.4,
    w: 11.3,
    h: 0.6,
    fontSize: 22,
    fontFace: "Calibri",
    color: COLORS.cyan,
    bold: true,
    align: "center"
  });

  slide.addText("We sincerely thank the Evaluators, Chairperson, Director, and Supervisor for their valuable time and guidance.", {
    x: 2.0,
    y: 3.1,
    w: 9.3,
    h: 0.5,
    fontSize: 12,
    fontFace: "Calibri",
    color: "94A3B8",
    align: "center"
  });

  // Project Info Card
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 2.5,
    y: 3.8,
    w: 8.3,
    h: 2.5,
    rectRadius: 0.15,
    fill: { color: "1E293B" },
    line: { color: "334155", width: 1.5 }
  });

  slide.addText("TEAMSYNC COLLABORATION SYSTEM", {
    x: 2.8,
    y: 4.05,
    w: 7.7,
    h: 0.35,
    fontSize: 14,
    fontFace: "Calibri",
    color: COLORS.indigoLight,
    bold: true,
    align: "center"
  });

  slide.addText([
    { text: "Candidate: ", options: { bold: true, color: COLORS.white } },
    { text: "VIKRAM M S (Register No: 25205096)\n", options: { color: "E2E8F0" } },
    { text: "Supervisor: ", options: { bold: true, color: COLORS.white } },
    { text: "Dr. K. ANURADHA, M.C.A., M.Phil., Ph.D. (Professor & Director, Dept. of MCA)\n", options: { color: "E2E8F0" } },
    { text: "Institution: ", options: { bold: true, color: COLORS.white } },
    { text: "Rathinam Technical Campus (Autonomous), Coimbatore\n", options: { color: "E2E8F0" } },
    { text: "Affiliated to: ", options: { bold: true, color: COLORS.white } },
    { text: "Anna University, Chennai 600025", options: { color: "E2E8F0" } }
  ], {
    x: 2.8,
    y: 4.45,
    w: 7.7,
    h: 1.6,
    fontSize: 11,
    fontFace: "Calibri",
    align: "center",
    lineSpacingMultiple: 1.3
  });

  slide.addText("OPEN FOR VIVA-VOCE EVALUATION & LIVE DEMONSTRATION", {
    x: 1.0,
    y: 6.55,
    w: 11.3,
    h: 0.4,
    fontSize: 11,
    fontFace: "Calibri",
    color: "A5B4FC",
    bold: true,
    align: "center"
  });
}

// Generate PPTX
console.log("Generating presentation:", outputPath);
pptx.writeFile({ fileName: outputPath })
  .then(fileName => {
    console.log("SUCCESS: PPTX file created successfully at:", fileName);
  })
  .catch(err => {
    console.error("ERROR generating PPTX:", err);
    process.exit(1);
  });
