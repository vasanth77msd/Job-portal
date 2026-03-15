import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/Login";
import SignupPage from "./pages/Signup";
import CandidateDashboard from "./pages/candidate/CandidateDashboard";
import JobListings from "./pages/candidate/JobListings";
import MyApplications from "./pages/candidate/MyApplications";
import VoiceInterview from "./pages/candidate/VoiceInterview";
import InterviewResults from "./pages/candidate/InterviewResults";
import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard";
import PostJob from "./pages/recruiter/PostJob";
import ManageJobs from "./pages/recruiter/ManageJobs";
import JobApplicants from "./pages/recruiter/JobApplicants";
import CandidateRankings from "./pages/recruiter/CandidateRankings";
import OfferManagement from "./pages/recruiter/OfferManagement";

const queryClient = new QueryClient();

function AuthRedirect({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useAuth();
  if (isAuthenticated) {
    return <Navigate to={user?.role === "candidate" ? "/candidate" : "/recruiter"} replace />;
  }
  return <>{children}</>;
}

const App = () => {
  console.log("App component rendering");
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<AuthRedirect><LoginPage /></AuthRedirect>} />
              <Route path="/signup" element={<AuthRedirect><SignupPage /></AuthRedirect>} />

              {/* Candidate */}
              <Route path="/candidate" element={<ProtectedRoute allowedRole="candidate"><CandidateDashboard /></ProtectedRoute>} />
              <Route path="/candidate/jobs" element={<ProtectedRoute allowedRole="candidate"><JobListings /></ProtectedRoute>} />
              <Route path="/candidate/applications" element={<ProtectedRoute allowedRole="candidate"><MyApplications /></ProtectedRoute>} />
              <Route path="/candidate/interview/:id" element={<ProtectedRoute allowedRole="candidate"><VoiceInterview /></ProtectedRoute>} />
              <Route path="/candidate/results/:id" element={<ProtectedRoute allowedRole="candidate"><InterviewResults /></ProtectedRoute>} />

              {/* Recruiter */}
              <Route path="/recruiter" element={<ProtectedRoute allowedRole="recruiter"><RecruiterDashboard /></ProtectedRoute>} />
              <Route path="/recruiter/jobs/new" element={<ProtectedRoute allowedRole="recruiter"><PostJob /></ProtectedRoute>} />
              <Route path="/recruiter/jobs" element={<ProtectedRoute allowedRole="recruiter"><ManageJobs /></ProtectedRoute>} />
              <Route path="/recruiter/jobs/:id/applicants" element={<ProtectedRoute allowedRole="recruiter"><JobApplicants /></ProtectedRoute>} />
              <Route path="/recruiter/rankings/:jobId" element={<ProtectedRoute allowedRole="recruiter"><CandidateRankings /></ProtectedRoute>} />
              <Route path="/recruiter/offers" element={<ProtectedRoute allowedRole="recruiter"><OfferManagement /></ProtectedRoute>} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

