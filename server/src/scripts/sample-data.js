// Made-up companies and their jobs, added to the live site by reset.js.
// Each company has its own recruiter account, because a recruiter owns one company.
import { demoJobs } from "./demo-data.js";

const job = (title) => {
  const found = demoJobs.find((item) => item.title === title);
  if (!found) throw new Error(`No sample job called ${title}`);
  return found;
};

export const sampleCompanies = [
  {
    recruiter: { name: "Priya Nair", email: "priya@neelam-labs.example" },
    company: {
      name: "Neelam Software Labs",
      website: "",
      industry: "Software development",
      location: "Bengaluru, India",
      about:
        "A made-up product company that builds billing and payroll software for small businesses across India. Teams are small, releases are weekly, and everyone talks to customers.",
    },
    jobs: [
      job("Software Engineer"),
      job("Frontend Developer"),
      job("Technical Writer"),
      {
        title: "Backend Developer Intern",
        location: "Bengaluru, India",
        type: "Internship",
        salary: 300000,
        tags: ["Node.js", "MongoDB", "Internship"],
        overview:
          "Spend six months building real features with our backend team, with a mentor for every project.",
        responsibilities: [
          "Build small API features with Node.js.",
          "Write tests for the code you ship.",
          "Join code reviews and design discussions.",
        ],
        qualifications: [
          "Final-year student or recent graduate.",
          "Some experience with JavaScript and databases.",
        ],
      },
    ],
  },
  {
    recruiter: { name: "Rahul Desai", email: "rahul@saffron-analytics.example" },
    company: {
      name: "Saffron Analytics",
      website: "",
      industry: "Data and analytics",
      location: "Delhi, India",
      about:
        "A made-up analytics firm that helps retailers understand what sells, where and why. Our dashboards are used every morning by store managers in 40 cities.",
    },
    jobs: [job("Data Analyst"), job("Product Manager")],
  },
  {
    recruiter: { name: "Sara Thomas", email: "sara@harbour-cloud.example" },
    company: {
      name: "Harbour Cloud Systems",
      website: "",
      industry: "Cloud infrastructure",
      location: "Pune, India",
      about:
        "A made-up cloud consultancy that moves companies' systems to the cloud and keeps them running safely afterwards.",
    },
    jobs: [
      job("DevOps Engineer"),
      job("Cloud Engineer"),
      job("Cybersecurity Analyst"),
    ],
  },
  {
    recruiter: { name: "Kabir Mehta", email: "kabir@kiran-studio.example" },
    company: {
      name: "Kiran Design Studio",
      website: "",
      industry: "Design and mobile apps",
      location: "Mumbai, India",
      about:
        "A made-up studio that designs and builds mobile apps for banks, schools and hospitals. We care about apps that work for everyone, on any phone.",
    },
    jobs: [job("UI/UX Designer"), job("Mobile App Developer")],
  },
];
