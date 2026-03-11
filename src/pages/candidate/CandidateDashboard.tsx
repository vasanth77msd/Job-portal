import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { mockApplications, mockJobs, mockInterviews } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Briefcase, FileText, Mic, TrendingUp } from "lucide-react";

export default function CandidateDashboard() {
  const { user } = useAuth();
  const myApps = mockApplications;
  const upcoming = mockInterviews.filter((i) => i.status === "pending" || i.status === "in_progress");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{myApps.length}</p>
                <p className="text-xs text-muted-foreground">Applications</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{myApps.filter((a) => a.status === "selected").length}</p>
                <p className="text-xs text-muted-foreground">Selected</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <Mic className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">{myApps.filter((a) => a.status === "interview_scheduled").length}</p>
                <p className="text-xs text-muted-foreground">Interviews</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-info/10 flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-info" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockJobs.length}</p>
                <p className="text-xs text-muted-foreground">Open Jobs</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile / Skills */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Your Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground mr-2">Skills:</span>
              {user?.skills?.map((s) => (
                <Badge key={s} variant="secondary">{s}</Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Upload Resume</Button>
              <Button variant="outline" size="sm">Edit Skills</Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Applications */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Applications</CardTitle>
            <Link to="/candidate/applications">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myApps.slice(0, 3).map((app) => {
                const job = mockJobs.find((j) => j.id === app.jobId);
                return (
                  <div key={app.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div>
                      <p className="font-medium text-sm">{job?.title || "Unknown Job"}</p>
                      <p className="text-xs text-muted-foreground">{job?.company} · Applied {app.appliedAt}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={app.status} />
                      {app.status === "interview_scheduled" && (
                        <Link to={`/candidate/interview/${app.id}`}>
                          <Button size="sm" variant="default">
                            <Mic className="h-3 w-3 mr-1" />Start Interview
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
