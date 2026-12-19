// Company details and menu shared by every page

import person1 from "../../../public/assets/person1.jpg";
import person2 from "../../../public/assets/person2.jpg";
import person3 from "../../../public/assets/person3.jpg";

export const company = {
  name: "Vision Hire Solutions",
  url: "https://vision-hire-solutions.vercel.app",
  description:
    "Discover job opportunities and career advice tailored to help you excel. Empowering professionals to achieve their goals with Vision Hire Solutions.",
  phone: "+917021739604",
  phoneLabel: "+91 702-173-9604",
  email: "mksh400@gmail.com",
};

export const developer = {
  name: "Mukesh Sharma",
  url: "https://mukesh-sharma.vercel.app/",
};

export const routes = [
  { path: "/jobs", label: "Find Jobs" },
  { path: "/about", label: "About Us" },
  { path: "/contact", label: "Contact Us" },
];

// Placeholders, until the real team's names and photos are added
export const members = [
  { image: person1, name: "John Doe", position: "Team Lead" },
  { image: person2, name: "Jane Smith", position: "Project Manager" },
  { image: person3, name: "Michael Johnson", position: "Developer" },
];
