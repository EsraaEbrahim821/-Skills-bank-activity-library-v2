/**
 * Central activity data.
 *
 * To add a new activity: add a new object to this array. No other file
 * needs to change — index.html and activity.html both render from here.
 *
 * Fields you can safely leave as null/empty when a resource is not ready yet:
 *   trainerDashboardUrl, githubUrl, facilitatorGuideUrl, sourceFileUrl, thumbnail
 * Any of these that are empty are automatically hidden in the UI instead of
 * producing a broken link.
 *
 * status: "available" | "soon"
 *   "soon" activities render as quiet, non-clickable placeholder cards and
 *   are excluded from search results.
 */

const ACTIVITIES = [
  {
    id: "mission-control",
    name: "Mission Control — Multi-Chat Simulation",
    trainingTitle: "Customer Service Excellence via Chat",
    topic: "Multi-Chat Handling",
    description:
      "An individual multi-chat simulation where participants scan four simultaneous customer conversations, label risk, prioritize the queue, and choose responses while protecting trust, privacy, continuity, and service control.",
    learningObjective:
      "Practice controlled attention across multiple customer chats by identifying risk, prioritizing conversations, managing silence, protecting privacy, maintaining continuity, and checking accuracy before sending.",
    mechanic: "Interactive simulation and decision-making",
    mode: "Individual",
    duration: "12–18 minutes",
    language: "English",
    tags: [
      "mission control",
      "multi-chat",
      "customer service",
      "chat support",
      "prioritization",
      "privacy",
      "customer trust",
      "digital communication",
      "holding updates",
      "continuity",
      "public complaints",
      "accuracy check"
    ],
    thumbnail: "assets/activities/mission-control/thumbnail.svg",
    thumbnailAlt:
      "Abstract illustration of a chat queue: four conversation rows with one highlighted as the active thread.",
    qrCode: "assets/activities/mission-control/qr-code.png",
    playUrl: "https://esraaebrahim821.github.io/mission-control-firebase.html/",
    trainerDashboardUrl:
      "https://esraaebrahim821.github.io/mission-control-firebase.html/trainer-dashboard.html",
    // No repository URL was supplied for this activity yet — left empty on
    // purpose so the "View on GitHub" action stays hidden rather than
    // pointing at a guessed link. Add the exact URL here when available.
    githubUrl: "",
    facilitatorGuideUrl:
      "downloads/mission-control/Mission_Control_Multi_Chat_Facilitator_Guide_AUDITED_FINAL_v2.docx",
    facilitatorGuideFilename:
      "Mission_Control_Multi_Chat_Facilitator_Guide_AUDITED_FINAL_v2.docx",
    sourceFileUrl: "downloads/mission-control/mission-control-firebase.html",
    sourceFileFilename: "mission-control-firebase.html",
    status: "available"
  },
  {
    id: "coming-soon-1",
    status: "soon"
  },
  {
    id: "coming-soon-2",
    status: "soon"
  },
  {
    id: "coming-soon-3",
    status: "soon"
  }
];
