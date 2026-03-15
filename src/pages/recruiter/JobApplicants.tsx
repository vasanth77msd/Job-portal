import { useParams } from "react-router-dom";
import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/services/api";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle, Mail, Users, FileText } from "lucide-react";
import type { Application, Job, User, ApplicationStatus, OfferLetter } from "@/types";

export default function JobApplicants() {
  const { id } = useParams();
  const { user } = useAuth();
  const { toast } = useToast();

  const queryClient = useQueryClient();

  const { data: jobsData = [] } = useQuery<Job[]>({
    queryKey: ['jobs'],
    queryFn: () => api.get('/api/jobs').then(res => res.data),
  });

  const { data: applicationsData = [] } = useQuery<Application[]>({
    queryKey: ['applications', id],
    queryFn: () => api.get(`/api/applications/${id}`).then(res => res.data),
  });

  const { data: usersData = [] } = useQuery<User[]>({
    queryKey: ['users'],
    queryFn: () => api.get('/api/users').then(res => res.data).catch(() => []),
  });

  const job = jobsData.find((j) => j.id === id);
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [formData, setFormData] = useState({
    salary: '',
    startDate: '',
    offerDetails: ''
  });
  const [offerDialogOpen, setOfferDialogOpen] = useState(false);

  const applicants = applicationsData
    .filter((a) => a.jobId === id)
    .map((app) => {
      const candidate = usersData.find((u) => u.id === app.candidateId);
      const jobReqs = job?.requirements ? job.requirements.split(',').map(s => s.trim().toLowerCase()) : [];
      const candSkills = candidate?.skills || [];
      const matchCount = candSkills.filter((skill) => 
        jobReqs.some((req) => req.includes(skill.toLowerCase()))
      ).length;
      const matchPercentage = jobReqs.length > 0 ? Math.round((matchCount / jobReqs.length) * 100) : 0;

      return { ...app, candidateSkills: candSkills, matchPercentage, candidate, candidateName: candidate?.name, candidateEmail: app.candidateEmail };
    })
    .sort((a, b) => b.matchPercentage - a.matchPercentage);

  const updateApplicationMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ApplicationStatus }) =>
      api.put(`/api/applications/${id}`, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications', id] });
      toast({
        title: "Status updated",
        description: `Candidate status has been updated.`,
      });
    },
    onError: () => {
      toast({
        title: "Update failed",
        description: "Failed to update application status.",
        variant: "destructive",
      });
    },
  });

  const createOfferLetterMutation = useMutation({
    mutationFn: (data: {
      applicationId: string;
      candidateName: string;
      jobTitle: string;
      company: string;
      salary: string;
      startDate: string;
      offerDetails: string;
    }) => api.post('/api/offer-letters', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications', id] });
      toast({
        title: "Offer letter created",
        description: "Offer letter has been generated and sent.",
      });
      setOfferDialogOpen(false);
      setFormData({ salary: '', startDate: '', offerDetails: '' });
      setSelectedApp(null);
    },
    onError: () => {
      toast({
        title: "Failed to create offer letter",
        variant: "destructive",
      });
    },
  });

  const handleOpenOfferDialog = (app: any) => {
    setSelectedApp(app);
    setFormData({
      salary: job?.salary || '',
      startDate: '',
      offerDetails: ''
    });
    setOfferDialogOpen(true);
  };

  const handleOfferSubmit = () => {
    if (!selectedApp || !formData.salary || !formData.startDate) return;
    createOfferLetterMutation.mutate({
      applicationId: selectedApp.id,
      candidateName: selectedApp.candidateName,
      jobTitle: job?.title || '',
      company: job?.company || '',
      ...formData
    });
  };

  const handleReject = (appId: string, name: string) => {
    updateApplicationMutation.mutate({ id: appId, status: "rejected" });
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
                    {/* Skills & Match % */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="secondary" className="text-xs">Match: {app.matchPercentage}%</Badge>
                          </div>
                          <Progress value={app.matchPercentage} className="h-1.5" />
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {app.candidateSkills?.slice(0, 5).map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {app.candidateSkills && app.candidateSkills.length > 5 && (
                          <Badge variant="outline" className="text-xs">+{app.candidateSkills.length - 5} more</Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>Applied:</span>
                      <span className="font-medium">{new Date(app.appliedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={app.status} />
                    {app.status === "applied" && (
                      <>
                        <Button 
                          size="sm" 
                          onClick={() => handleOpenOfferDialog(app)}
                          disabled={updateApplicationMutation.isPending}
                        >
                          <FileText className="h-3 w-3 mr-1" />Shortlist & Send Offer
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => handleReject(app.id, app.candidateName)}
                          disabled={updateApplicationMutation.isPending}
                        >
                          <XCircle className="h-3 w-3 mr-1" />Reject
                        </Button>
                      </>
                    )}
                    {app.status === "shortlisted" && (
                      <>
                        <Dialog open={offerDialogOpen && selectedApp?.id === app.id} onOpenChange={(open) => { if (!open) setOfferDialogOpen(false); }}>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="default">
                              <FileText className="h-3 w-3 mr-1" />Send Offer Letter
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Send Offer Letter to {selectedApp?.candidateName}</DialogTitle>
                              <DialogDescription>
                                Create and send an offer letter for {job?.title} at {job?.company}.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="space-y-2">
                                <Label htmlFor="salary">Salary</Label>
                                <Input
                                  id="salary"
                                  value={formData.salary}
                                  onChange={(e) => setFormData({...formData, salary: e.target.value})}
                                  placeholder="e.g. $100,000"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="startDate">Start Date</Label>
                                <Input
                                  id="startDate"
                                  type="date"
                                  value={formData.startDate}
                                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="offerDetails">Offer Details</Label>
                                <Textarea
                                  id="offerDetails"
                                  value={formData.offerDetails}
                                  onChange={(e) => setFormData({...formData, offerDetails: e.target.value})}
                                  placeholder="Benefits, equity, additional terms..."
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setOfferDialogOpen(false)}>Cancel</Button>
                              <Button onClick={handleOfferSubmit} disabled={createOfferLetterMutation.isPending || !formData.salary || !formData.startDate}>
                                Generate & Send Offer
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                        <Button size="sm" variant="outline">
                          <Mail className="h-3 w-3 mr-1" />Send Interview Link
                        </Button>
                      </>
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
