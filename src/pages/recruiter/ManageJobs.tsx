import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Users, Trophy, MapPin } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

export default function ManageJobs() {
  const { user } = useAuth();

  const { data: jobsData = [], isLoading, error } = useQuery({
    queryKey: ['my-jobs'],
    queryFn: () => api.get('/api/jobs').then(res => res.data),
  });

  const { data: applicationsData = [] } = useQuery({
    queryKey: ['applications'],
    queryFn: () => api.get('/api/applications').then(res => res.data),
  });

  const myJobs = jobsData
    .filter((job: any) => job.postedBy === user?.email)
    .map((job: any) => ({
      ...job,
      applicantCount: applicationsData.filter((app: any) => app.jobId === job.id).length,
    }));

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-4 w-80 mt-2" />
            </div>
            <Skeleton className="h-10 w-32" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">Manage Jobs</h1>
            <p className="text-destructive">Failed to load jobs. Please refresh.</p>
          </div>
          <Link to="/recruiter/jobs/new">
            <Button>Post New Job</Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Manage Jobs</h1>
            <p className="text-muted-foreground">View and manage all your job postings ({myJobs.length})</p>
          </div>
          <Link to="/recruiter/jobs/new">
            <Button>Post New Job</Button>
          </Link>
        </div>

        {myJobs.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground mb-4">No jobs posted yet.</p>
              <Link to="/recruiter/jobs/new">
                <Button>Post Your First Job</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {myJobs.map((job: any) => (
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
                    <p className="text-xs text-muted-foreground">Posted {job.postedAt} · {job.applicantCount || 0} applicants</p>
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
        )}
      </div>
    </DashboardLayout>
  );
}
