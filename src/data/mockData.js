// Mock data for jobs, users, and applications
export const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "CGI",
    location: "Remote",
    type: "Full-time",
    description: "We are looking for a skilled Frontend Developer...",
    requirements: "React, JavaScript, HTML, CSS",
    postedDate: "2023-10-15",
    status: "Active",
    website:"https://www.cgi.com/en"
  },
  {
    id: 2,
    title: "Cloud  Engineer",
    company: "Infosys",
    location: "Bangalore",
    type: "Full-time",
    description: "Work on React applications with a talented team.",
    postedDate: "2025-09-15",
    status: "Active",
    website: "https://www.infosys.com"
  },
   {
    id: 3,
    title: "Backend Engineer",
    company: "TCS",
    location: "Hyderabad",
    type: "Full-time",
    description: "Build scalable backend services in Node.js.",
    postedDate: "2025-09-14",
    status: "Active",
    website: "https://www.tcs.com"
  },
  {
    id: 4,
    title: "UI/UX Designer",
    company: "Wipro",
    location: "Chennai",
    type: "Contract",
    description: "Design user-friendly interfaces and improve UX.",
    postedDate: "2025-09-10",
    status: "Closed",
    website: "https://www.wipro.com"
  },
  {
    id: 5,
    title: "UI/UX Designer",
    company: "Wipro",
    location: "Chennai",
    type: "Contract",
    description: "Design user-friendly interfaces and improve UX.",
    postedDate: "2025-09-10",
    status: "Closed",
    website: "https://www.wipro.com"
  }
  // Add more job objects
];

export const users = [
  {
    id: 1,
    email: "employee@example.com",
    password: "password123",
    role: "employee",
    name: "John Doe",
    resume: null
  },
  {
    id: 2,
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
    name: "Admin User"
  }
];

export const applications = [
  {
    id: 1,
    jobId: 1,
    userId: 1,
    status: "Pending",
    appliedDate: "2023-10-20",
    coverLetter: "I'm excited to apply for this position...",
    resume: null
  }
];