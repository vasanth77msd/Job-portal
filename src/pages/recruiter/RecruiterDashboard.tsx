import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Briefcase, Users, Trophy, PlusCircle, FileCheck, FileText, Download } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function RecruiterDashboard() {
  const { user } = useAuth();
  const [offerLetters, setOfferLetters] = useState([]);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    candidateName: '',
    jobTitle: '',
    company: '',
    salary: '',
    startDate: '',
    offerDetails: ''
  });

  const { data: jobsData = [] } = useQuery({
    queryKey: ['jobs'],
    queryFn: () => api.get('/api/jobs').then(res => res.data),
  });

  const { data: applicationsData = [] } = useQuery({
    queryKey: ['applications'],
    queryFn: () => api.get('/api/applications').then(res => res.data),
  });

  const totalApplicants = applicationsData.length;
  const shortlisted = applicationsData.filter((a: any) => a.status === "shortlisted" || a.status === "interview_scheduled").length;
  const myJobsCount = jobsData.filter((j: any) => j.postedBy === user?.email).length;

  useEffect(() => {
    loadOfferLetters();
  }, []);

  const loadOfferLetters = async () => {
    try {
      const response = await api.get('/api/offer-letters');
      setOfferLetters(response.data);
    } catch (error) {
      console.error('Error loading offer letters:', error);
    }
  };

  const handleCreateOfferLetter = async () => {
    if (!selectedApplication) return;

    try {
      await api.post('/api/offer-letters', {
        applicationId: selectedApplication.id,
        ...formData
      });
      toast.success('Offer letter created successfully!');
      setIsCreateDialogOpen(false);
      setFormData({
        candidateName: '',
        jobTitle: '',
        company: '',
        salary: '',
        startDate: '',
        offerDetails: ''
      });
      setSelectedApplication(null);
      loadOfferLetters();
    } catch (error) {
      toast.error('Failed to create offer letter');
    }
  };

  const downloadOfferLetter = async (offerLetterId) => {
    try {
      const response = await api.get(`/api/offer-letters/${offerLetterId}/download`, {
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `offer_letter.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      toast.error('Failed to download offer letter');
    }
  };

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
                <p className="text-2xl font-bold">{myJobsCount}</p>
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
                <p className="text-2xl font-bold">{0}</p> {/* TODO: Real interview data */}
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
              {jobsData.filter((j: any) => j.postedBy === user?.email).slice(0, 3).map((job: any) => (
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

        {/* Offer Letters */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Offer Letters</CardTitle>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  Create Offer Letter
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create Offer Letter</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label>Select Application</Label>
                    <Select onValueChange={(value) => {
                      const app = applicationsData?.find(a => a.id === value);
                      setSelectedApplication(app);
                      if (app) {
                        const job = jobsData.find(j => j.id === app.jobId);
                        setFormData({
                          candidateName: app.candidateName,
                          jobTitle: job?.title || '',
                          company: job?.company || '',
                          salary: job?.salary || '',
                          startDate: '',
                          offerDetails: ''
                        });
                      }
                    }}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an application" />
                      </SelectTrigger>
                      <SelectContent>
                        {applicationsData
                          ?.filter(app => app.status === 'selected')
                          ?.map(app => {
                            const job = jobsData.find(j => j.id === app.jobId);
                            return (
                              <SelectItem key={app.id} value={app.id}>
                                {app.candidateName} - {job?.title}
                              </SelectItem>
                            );
                          })}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Candidate Name</Label>
                      <Input
                        value={formData.candidateName}
                        onChange={(e) => setFormData({...formData, candidateName: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label>Job Title</Label>
                      <Input
                        value={formData.jobTitle}
                        onChange={(e) => setFormData({...formData, jobTitle: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label>Company</Label>
                      <Input
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label>Salary</Label>
                      <Input
                        value={formData.salary}
                        onChange={(e) => setFormData({...formData, salary: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label>Start Date</Label>
                      <Input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Offer Details</Label>
                    <Textarea
                      value={formData.offerDetails}
                      onChange={(e) => setFormData({...formData, offerDetails: e.target.value})}
                      placeholder="Additional terms, benefits, etc."
                      rows={4}
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleCreateOfferLetter}>
                      Create Offer Letter
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {offerLetters.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">No offer letters created yet</p>
              ) : (
                offerLetters.map((letter) => (
                  <div key={letter.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div>
                      <p className="font-medium text-sm">{letter.candidateName}</p>
                      <p className="text-xs text-muted-foreground">{letter.jobTitle} at {letter.company}</p>
                      <p className="text-xs text-muted-foreground">Created: {new Date(letter.createdAt).toLocaleDateString()}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => downloadOfferLetter(letter.id)}
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Download PDF
                    </Button>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
