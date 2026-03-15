import { DashboardLayout } from "@/components/DashboardLayout";
import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Mic, BarChart3, FileText, Download } from "lucide-react";
import type { OfferLetter } from "@/types";

export default function MyApplications() {
  const { data: applicationsData = [] } = useQuery({
    queryKey: ['applications'],
    queryFn: () => api.get('/api/applications').then(res => res.data),
  });
  const { data: jobsData = [] } = useQuery({
    queryKey: ['jobs'],
    queryFn: () => api.get('/api/jobs').then(res => res.data),
  });
  const { data: offerLettersData = [] } = useQuery({
    queryKey: ['offer-letters'],
    queryFn: () => api.get('/api/offer-letters').then(res => res.data),
  });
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
            const count = applicationsData.filter((a) => a.status === s).length;
            return (
              <div key={s} className="flex items-center gap-1.5">
                <StatusBadge status={s} />
                <span className="text-xs text-muted-foreground">({count})</span>
              </div>
            );
          })}
        </div>

        {offerLettersData.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Offer Letters</h2>
            <div className="grid gap-4">
              {offerLettersData.map((offer) => (
                <Card key={offer.id}>
                  <CardContent className="p-5">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      <div className="space-y-2">
                        <h3 className="font-semibold">{offer.jobTitle}</h3>
                        <p className="text-sm text-muted-foreground">{offer.company}</p>
                        <p className="text-sm">Salary: {offer.salary}</p>
                        <p className="text-sm">Start Date: {new Date(offer.startDate).toLocaleDateString()}</p>
                      </div>
                      <Button 
                        onClick={async () => {
                          const res = await api.get(`/api/offer-letters/${offer.id}/download`, { responseType: 'blob' });
                          const url = window.URL.createObjectURL(new Blob([res.data]));
                          const link = document.createElement('a');
                          link.href = url;
                          link.download = `offer_letter_${offer.candidateName.replace(/ /g, '_')}.pdf`;
                          link.click();
                        }}
                        className="flex items-center gap-2"
                      >
                        <Download className="h-4 w-4" />
                        Download PDF
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-4">
          {applicationsData.map((app) => {
            const job = jobsData?.find((j) => j.id === app.jobId);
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
