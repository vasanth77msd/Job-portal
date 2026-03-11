import { DashboardLayout } from "@/components/DashboardLayout";
import { mockAllApplications, mockJobs } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { FileCheck, Mail, CheckCircle } from "lucide-react";

export default function OfferManagement() {
  const { toast } = useToast();
  const selectedCandidates = mockAllApplications.filter((a) => a.status === "selected" || a.status === "interviewed");

  const handleSendOffer = (name: string) => {
    toast({ title: "Offer letter sent!", description: `Offer letter emailed to ${name}.` });
  };

  const handleGeneratePDF = (name: string) => {
    toast({ title: "PDF generated", description: `Offer letter PDF for ${name} created.` });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Offer Management</h1>
          <p className="text-muted-foreground">Manage offers and send offer letters</p>
        </div>

        <div className="grid gap-4">
          {selectedCandidates.map((app) => {
            const job = mockJobs.find((j) => j.id === app.jobId);
            return (
              <Card key={app.id}>
                <CardContent className="p-5 flex flex-col sm:flex-row items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{app.candidateName}</p>
                      <Badge variant={app.status === "selected" ? "default" : "secondary"} className="capitalize">
                        {app.status === "selected" ? "Selected" : "Pending Decision"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{job?.title} · {job?.company}</p>
                    <p className="text-xs text-muted-foreground">{app.candidateEmail}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleGeneratePDF(app.candidateName)}>
                      <FileCheck className="h-3 w-3 mr-1" />Generate PDF
                    </Button>
                    <Button size="sm" onClick={() => handleSendOffer(app.candidateName)}>
                      <Mail className="h-3 w-3 mr-1" />Send Offer
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          {selectedCandidates.length === 0 && (
            <p className="text-center text-muted-foreground py-8">No candidates ready for offers yet.</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
