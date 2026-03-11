import { DashboardLayout } from "@/components/DashboardLayout";
import { mockJobs } from "@/data/mock";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Users, Trophy, MapPin } from "lucide-react";

export default function ManageJobs() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Manage Jobs</h1>
            <p className="text-muted-foreground">View and manage all your job postings</p>
          </div>
          <Link to="/recruiter/jobs/new">
            <Button>Post New Job</Button>
          </Link>
        </div>

        <div className="grid gap-4">
          {mockJobs.map((job) => (
            <Card key={job.id}>
              <CardContent className="p-5 flex flex-col sm:flex-row items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{job.title}</h3>
                    <Badge variant={job.status === "open" ? "default" : "secondary"} className="capitalize">{job.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {job.location} · {job.company}
                  </p>
                  <p className="text-xs text-muted-foreground">Posted {job.postedAt} · {job.applicantCount} applicants</p>
                </div>
                <div className="flex gap-2">
                  <Link to={`/recruiter/jobs/${job.id}/applicants`}>
                    <Button size="sm" variant="outline"><Users className="h-3 w-3 mr-1" />Applicants</Button>
                  </Link>
                  <Link to={`/recruiter/rankings/${job.id}`}>
                    <Button size="sm" variant="outline"><Trophy className="h-3 w-3 mr-1" />Rankings</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
