export const JOB_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
  "Remote",
];

const LAKH = 100_000;

// People compare Indian salaries in lakhs: 12,50,000 is "₹12.5 lakh a year"
export const formatSalary = (salary) =>
  salary >= LAKH
    ? `₹${(salary / LAKH).toLocaleString("en-IN", { maximumFractionDigits: 2 })} lakh a year`
    : `₹${salary.toLocaleString("en-IN")} a year`;

// A fixed time zone, so the server and the browser write the same date
export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
