export type UserRole = "candidate" | "recruiter";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  skills?: string[];
  resumeUrl?: string;
  createdAt: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "full-time" | "part-time" | "contract" | "remote";
  experienceLevel: "entry" | "mid" | "senior";
  description: string;
  requiredSkills: string[];
  salary?: string;
  postedBy: string;
  postedAt: string;
  status: "open" | "closed";
  applicantCount: number;
}

export type ApplicationStatus =
  | "applied"
  | "shortlisted"
  | "interview_scheduled"
  | "interviewed"
  | "selected"
  | "rejected";

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  resumeUrl: string;
  skills: string[];
  matchPercentage: number;
  status: ApplicationStatus;
  appliedAt: string;
  job?: Job;
}

export interface Interview {
  id: string;
  applicationId: string;
  candidateId: string;
  candidateName: string;
  jobId: string;
  jobTitle: string;
  scheduledAt: string;
  status: "pending" | "in_progress" | "completed";
  transcript?: string;
  duration?: number;
}

export interface Score {
  id: string;
  interviewId: string;
  candidateId: string;
  candidateName: string;
  jobId: string;
  overallScore: number;
  technicalScore: number;
  communicationScore: number;
  problemSolvingScore: number;
  feedback: string;
  grade: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}
