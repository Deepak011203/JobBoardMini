// Mock data for jobs, users, and applications
export const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Tech Solutions Inc.",
    location: "Remote",
    type: "Full-time",
    description: "We are looking for a skilled Frontend Developer...",
    requirements: "React, JavaScript, HTML, CSS",
    postedDate: "2023-10-15",
    status: "Active"
  },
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