export const JOB_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
  "Remote",
];

const ICONS = [
  [/design/i, "bi-palette"],
  [/data|analyst/i, "bi-bar-chart"],
  [/cloud/i, "bi-cloud"],
  [/devops|server|backend|network/i, "bi-server"],
  [/mobile|app\b/i, "bi-phone"],
  [/security/i, "bi-key"],
  [/writ|content/i, "bi-file-text"],
  [/engineer|developer|software/i, "bi-laptop"],
];

export const jobIcon = (title) =>
  `bi ${ICONS.find(([pattern]) => pattern.test(title))?.[1] ?? "bi-briefcase"}`;

export const formatSalary = (salary) =>
  `₹${salary.toLocaleString("en-IN")}/year`;

// A fixed time zone, so the server and the browser write the same date
export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
