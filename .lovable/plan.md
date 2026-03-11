
# AI Hiring Web Application — Frontend

A complete, corporate-styled React frontend for a two-sided AI hiring platform (Candidate + Recruiter/HR). The app will connect to your separately-hosted FastAPI backend via API calls.

---

## 1. Authentication Pages
- **Login page** with role selection (Candidate / Recruiter)
- **Signup page** with role-based registration fields
- JWT token management via an API service layer (stored in localStorage, attached to requests via Axios interceptors)
- Protected routes that redirect unauthenticated users

## 2. Candidate Dashboard
- **Profile section**: Upload resume (PDF), enter/edit skills, view profile info
- **Job Listings**: Browse available job postings with search and filters (skills, location, experience level)
- **Apply for Jobs**: One-click apply with resume and skills auto-attached
- **Application Tracker**: Visual status pipeline showing each application's stage (Applied → Shortlisted → Interview Scheduled → Selected / Rejected)
- **Voice Interview**: "Start Interview" button that connects to your external Voice Assistant API endpoint; shows interview status and progress
- **Interview Results**: View score breakdown, transcript, and feedback after interview completion

## 3. Recruiter / HR Dashboard
- **Post Jobs**: Form to create job postings with title, description, required skills, experience, and location
- **Manage Jobs**: View, edit, and close job postings
- **Candidate Pipeline**: View all applicants per job, sorted by match percentage
- **Job Matching View**: See auto-calculated skill match percentages; shortlist top K candidates with one click
- **Interview Management**: View interview scores, transcripts, and rankings for shortlisted candidates
- **HR Actions**: Mark candidates as Selected/Rejected; trigger offer letter generation and email sending (calls your backend API)
- **Ranked Candidates View**: Sorted leaderboard of interviewed candidates with scores

## 4. Shared Components & Layout
- **Sidebar navigation** with role-based menu items (candidate sees their menu, recruiter sees theirs)
- **Top header** with user info, notifications bell, and logout
- **Corporate color scheme**: Professional blues and grays, clean typography
- **Responsive design**: Works on desktop and tablet
- **Toast notifications** for actions (applied, shortlisted, email sent, etc.)

## 5. API Service Layer
- Centralized Axios instance with base URL configuration (pointing to your FastAPI backend)
- JWT interceptor for authenticated requests
- Service modules for: Auth, Jobs, Applications, Interviews, Scores, Offers
- Type-safe API response interfaces
- Error handling with user-friendly toast messages

## 6. Key Pages
| Page | Route | Role |
|------|-------|------|
| Login | `/login` | Both |
| Signup | `/signup` | Both |
| Candidate Dashboard | `/candidate` | Candidate |
| Job Listings | `/candidate/jobs` | Candidate |
| My Applications | `/candidate/applications` | Candidate |
| Voice Interview | `/candidate/interview/:id` | Candidate |
| Interview Results | `/candidate/results/:id` | Candidate |
| Recruiter Dashboard | `/recruiter` | Recruiter |
| Post Job | `/recruiter/jobs/new` | Recruiter |
| Job Applicants | `/recruiter/jobs/:id/applicants` | Recruiter |
| Candidate Rankings | `/recruiter/rankings/:jobId` | Recruiter |
| Offer Management | `/recruiter/offers` | Recruiter |

## 7. Mock Data & Backend-Ready
- All pages will use mock/placeholder data so you can see the full UI immediately
- API service layer is pre-wired — just update the base URL to your FastAPI server to go live
- TypeScript interfaces matching your expected backend schemas (users, jobs, applications, interviews, scores)
