export type ApplicationStatus = 'applied' | 'shortlisted' | 'interview_scheduled' | 'interviewed' | 'selected' | 'rejected';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'candidate' | 'recruiter';
  skills?: string[];
  resumeUrl?: string;
  createdAt: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary?: string;
  description: string;
  requirements: string; // comma-separated
  postedBy: string;
  createdAt: string;
  status?: 'open' | 'closed';
  applicantCount?: number;
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  candidateEmail: string;
  status: ApplicationStatus;
  appliedAt: string;
}

export interface OfferLetter {
  id: string;
  applicationId: string;
  candidateName: string;
  jobTitle: string;
  company: string;
  salary: string;
  startDate: string;
  offerDetails: string;
  pdfData: string;
  createdAt: string;
}

