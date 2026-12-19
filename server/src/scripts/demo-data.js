// Sample accounts and jobs for trying the site out locally. These passwords are
// public, so the seed script refuses to use them in production.

export const DEMO_PASSWORD = "demo-password";

export const demoUsers = {
  admin: { name: "Demo Admin", email: "admin@demo.test", role: "admin" },
  company: { name: "Demo Recruiter", email: "company@demo.test", role: "company" },
  seeker: {
    name: "Demo Seeker",
    email: "seeker@demo.test",
    role: "seeker",
    headline: "Frontend developer",
    location: "Mumbai, India",
    skills: ["JavaScript", "React.js", "CSS"],
  },
};

export const demoCompany = {
  name: "Demo Technologies",
  industry: "Information technology",
  location: "Mumbai, India",
  about: "A made-up company used to show how the portal works.",
  status: "approved",
};

const job = (title, location, type, salary, tags, overview, responsibilities, qualifications) => ({
  title,
  location,
  type,
  salary,
  tags,
  overview,
  responsibilities,
  qualifications,
});

export const demoJobs = [
  job("Software Engineer", "Bengaluru, India", "Full-time", 1200000, ["Software Development", "JavaScript", "Node.js"],
    "Build and run the services behind our customer platform, from design to production.",
    ["Design and build Node.js services.", "Review code and write tests.", "Find and fix problems in production."],
    ["2+ years of experience with JavaScript.", "Good knowledge of databases and APIs."]),
  job("UI/UX Designer", "Mumbai, India", "Part-time", 600000, ["UI Design", "UX Research", "Figma"],
    "Turn customer needs into clear, simple screens for web and mobile.",
    ["Interview users and test designs with them.", "Create wireframes and prototypes in Figma."],
    ["A portfolio of shipped work.", "Strong Figma skills."]),
  job("Product Manager", "Hyderabad, India", "Remote", 1500000, ["Product Management", "Agile", "Scrum"],
    "Decide what we build next and work with design and engineering to ship it.",
    ["Own the product roadmap.", "Write clear requirements.", "Measure the results of each release."],
    ["3+ years in product management.", "Experience with Agile teams."]),
  job("Data Analyst", "Delhi, India", "Full-time", 800000, ["Data Analysis", "SQL", "Tableau"],
    "Help every team make better decisions with data.",
    ["Build and maintain dashboards.", "Answer business questions with SQL."],
    ["Strong SQL skills.", "Experience with Tableau or a similar tool."]),
  job("DevOps Engineer", "Pune, India", "Full-time", 1400000, ["DevOps", "AWS", "CI/CD"],
    "Keep our releases fast and our systems healthy.",
    ["Maintain build and release pipelines.", "Monitor and improve AWS infrastructure."],
    ["Hands-on AWS experience.", "Good scripting skills."]),
  job("Mobile App Developer", "Chennai, India", "Contract", 1000000, ["Flutter", "React Native", "Mobile Development"],
    "Build our mobile app for Android and iOS.",
    ["Develop new app features.", "Publish releases to both app stores."],
    ["At least one published app.", "Experience with Flutter or React Native."]),
  job("Frontend Developer", "Kolkata, India", "Full-time", 900000, ["Frontend Development", "React.js", "CSS"],
    "Build fast, accessible pages that our customers enjoy using.",
    ["Build reusable React components.", "Work closely with designers."],
    ["Solid HTML, CSS and JavaScript.", "Experience with React."]),
  job("Cloud Engineer", "Ahmedabad, India", "Full-time", 1300000, ["Cloud Computing", "Azure", "Kubernetes"],
    "Design and run our cloud platform.",
    ["Manage Kubernetes clusters.", "Keep cloud costs under control."],
    ["Experience with Azure and Kubernetes."]),
  job("Cybersecurity Analyst", "Noida, India", "Remote", 1100000, ["Cybersecurity", "Network Security"],
    "Protect our systems and our customers' data.",
    ["Watch for and respond to security incidents.", "Run regular security reviews."],
    ["Good knowledge of network security."]),
  job("Technical Writer", "Jaipur, India", "Part-time", 500000, ["Technical Writing", "Documentation", "API"],
    "Write documentation that developers enjoy reading.",
    ["Write guides and API references.", "Keep existing documentation up to date."],
    ["Excellent written English.", "Comfortable reading code."]),
];
