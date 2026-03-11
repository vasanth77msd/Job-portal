import { DashboardLayout } from "@/components/DashboardLayout";
import { mockApplications, mockJobs } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Mic, BarChart3 } from "lucide-react";

export default function MyApplications() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">My Applications</h1>
          <p className="text-muted-foreground">Track all your job applications</p>
        </div>

        {/* Pipeline summary */}
        <div className="flex gap-2 flex-wrap">
          {(["applied", "shortlisted", "interview_scheduled", "interviewed", "selected", "rejected"] as const).map((s) => {
            const count = mockApplications.filter((a) => a.status === s).length;
            return (
              <div key={s} className="flex items-center gap-1.5">
                <StatusBadge status={s} />
                <span className="text-xs text-muted-foreground">({count})</span>
              </div>
            );
          })}
        </div>

        <div className="grid gap-4">
          {mockApplications.map((app) => {
            const job = mockJobs.find((j) => j.id === app.jobId);
            return (
              <Card key={app.id}>
                <CardContent className="p-5 flex flex-col sm:flex-row items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-semibold">{job?.title}</h3>
                    <p className="text-sm text-muted-foreground">{job?.company} · {job?.location}</p>
                    <p className="text-xs text-muted-foreground">Applied {app.appliedAt} · Match: {app.matchPercentage}%</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={app.status} />
                    {app.status === "interview_scheduled" && (
                      <Link to={`/candidate/interview/${app.id}`}>
                        <Button size="sm"><Mic className="h-3 w-3 mr-1" />Interview</Button>
                      </Link>
                    )}
                    {(app.status === "interviewed" || app.status === "selected") && (
                      <Link to={`/candidate/results/${app.id}`}>
                        <Button size="sm" variant="outline"><BarChart3 className="h-3 w-3 mr-1" />Results</Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
