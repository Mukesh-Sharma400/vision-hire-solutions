// Company details and menus shared by every page

export const company = {
  name: "Vision Hire Solutions",
  tagline: "Find work you can see yourself in.",
  url: "https://vision-hire-solutions.vercel.app",
  description:
    "Search jobs across India, apply in minutes and follow every application. Companies post jobs and review applicants in one place.",
  phone: "+917021739604",
  phoneLabel: "+91 702-173-9604",
  email: "mksh400@gmail.com",
};

export const developer = {
  name: "Mukesh Sharma",
  url: "https://mukesh-sharma.vercel.app/",
};

export const socialLinks = [
  {
    icon: "bi-whatsapp",
    href: `https://wa.me/${company.phone.replace("+", "")}`,
    label: "WhatsApp",
  },
  {
    icon: "bi-facebook",
    href: "https://www.facebook.com/MukeshSharma400",
    label: "Facebook",
  },
  {
    icon: "bi-instagram",
    href: "https://www.instagram.com/mukesh_sharma400",
    label: "Instagram",
  },
  {
    icon: "bi-threads",
    href: "https://www.threads.net/mukesh_sharma400",
    label: "Threads",
  },
];

export const routes = [
  { path: "/jobs", label: "Find jobs" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

// The logged-in pages of each role. The first one opens after logging in.
export const dashboards = {
  seeker: [
    { path: "/account", label: "Applications", icon: "bi-send" },
    { path: "/account/saved", label: "Saved jobs", icon: "bi-bookmark" },
    {
      path: "/account/profile",
      label: "Profile and resume",
      icon: "bi-person",
    },
  ],
  company: [
    { path: "/company", label: "Jobs and applicants", icon: "bi-briefcase" },
    { path: "/company/jobs/new", label: "Post a job", icon: "bi-plus-circle" },
    { path: "/company/profile", label: "Company details", icon: "bi-building" },
  ],
  admin: [
    { path: "/admin", label: "Overview", icon: "bi-grid" },
    { path: "/admin/companies", label: "Companies", icon: "bi-building" },
    { path: "/admin/jobs", label: "Jobs", icon: "bi-briefcase" },
    { path: "/admin/applications", label: "Applications", icon: "bi-send" },
    { path: "/admin/users", label: "Users", icon: "bi-people" },
    { path: "/admin/messages", label: "Messages", icon: "bi-envelope" },
  ],
};

// Shortcuts on the home page. `search` is what each one looks for.
export const fields = [
  { label: "Engineering", search: "engineer", icon: "bi-cpu" },
  { label: "Development", search: "developer", icon: "bi-code-slash" },
  { label: "Design", search: "design", icon: "bi-palette" },
  { label: "Data", search: "data", icon: "bi-bar-chart" },
  { label: "Product", search: "product", icon: "bi-box-seam" },
  { label: "Cloud", search: "cloud", icon: "bi-cloud" },
  { label: "Security", search: "security", icon: "bi-shield-lock" },
  { label: "Writing", search: "writing", icon: "bi-pen" },
];
