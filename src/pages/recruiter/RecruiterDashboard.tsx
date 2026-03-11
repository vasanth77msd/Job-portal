import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { mockJobs, mockAllApplications, mockScores } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Briefcase, Users, Trophy, PlusCircle, FileCheck } from "lucide-react";

export default function RecruiterDashboard() {
  const { user } = useAuth();
  const totalApplicants = mockAllApplications.length;
  const shortlisted = mockAllApplications.filter((a) => a.status === "shortlisted" || a.status === "interview_scheduled").length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Recruiter Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user?.name}</p>
          </div>
          <Link to="/recruiter/jobs/new">
            <Button><PlusCircle className="h-4 w-4 mr-2" />Post New Job</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockJobs.length}</p>
                <p className="text-xs text-muted-foreground">Active Jobs</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-info/10 flex items-center justify-center">
                <Users className="h-5 w-5 text-info" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalApplicants}</p>
                <p className="text-xs text-muted-foreground">Total Applicants</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <Trophy className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">{shortlisted}</p>
                <p className="text-xs text-muted-foreground">Shortlisted</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                <FileCheck className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockScores.length}</p>
                <p className="text-xs text-muted-foreground">Interviews Done</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Jobs overview */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Your Job Postings</CardTitle>
            <Link to="/recruiter/jobs">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockJobs.map((job) => (
                <div key={job.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div>
                    <p className="font-medium text-sm">{job.title}</p>
                    <p className="text-xs text-muted-foreground">{job.location} · {job.applicantCount} applicants</p>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/recruiter/jobs/${job.id}/applicants`}>
                      <Button size="sm" variant="outline">View Applicants</Button>
                    </Link>
                    <Link to={`/recruiter/rankings/${job.id}`}>
                      <Button size="sm" variant="outline"><Trophy className="h-3 w-3 mr-1" />Rankings</Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
