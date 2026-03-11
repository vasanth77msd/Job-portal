import { useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { mockAllApplications, mockJobs } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle, Mail } from "lucide-react";

export default function JobApplicants() {
  const { id } = useParams();
  const { toast } = useToast();
  const job = mockJobs.find((j) => j.id === id);
  const applicants = mockAllApplications.filter((a) => a.jobId === id).sort((a, b) => b.matchPercentage - a.matchPercentage);

  const handleShortlist = (name: string) => {
    toast({ title: "Candidate shortlisted", description: `${name} has been shortlisted and notified.` });
  };

  const handleReject = (name: string) => {
    toast({ title: "Candidate rejected", description: `${name} has been rejected.`, variant: "destructive" });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Applicants: {job?.title}</h1>
          <p className="text-muted-foreground">{job?.company} · {applicants.length} applicants</p>
        </div>

        <div className="grid gap-4">
          {applicants.map((app) => (
            <Card key={app.id}>
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                        {app.candidateName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold">{app.candidateName}</p>
                        <p className="text-xs text-muted-foreground">{app.candidateEmail}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {app.skills.map((s) => (
                        <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Match:</span>
                      <Progress value={app.matchPercentage} className="flex-1 max-w-[200px]" />
                      <span className="text-xs font-medium">{app.matchPercentage}%</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={app.status} />
                    {app.status === "applied" && (
                      <>
                        <Button size="sm" onClick={() => handleShortlist(app.candidateName)}>
                          <CheckCircle className="h-3 w-3 mr-1" />Shortlist
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleReject(app.candidateName)}>
                          <XCircle className="h-3 w-3 mr-1" />Reject
                        </Button>
                      </>
                    )}
                    {app.status === "shortlisted" && (
                      <Button size="sm" variant="outline">
                        <Mail className="h-3 w-3 mr-1" />Send Interview Link
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {applicants.length === 0 && (
            <p className="text-center text-muted-foreground py-8">No applicants yet.</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
