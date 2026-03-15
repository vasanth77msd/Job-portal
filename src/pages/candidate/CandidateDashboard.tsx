import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Briefcase, FileText, Mic, TrendingUp, Edit, Upload, Download, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import api from "@/services/api";

export default function CandidateDashboard() {
  const { user, updateProfile } = useAuth();
  const [editingSkills, setEditingSkills] = useState(false);
  const [skillsInput, setSkillsInput] = useState(user?.skills?.join(', ') || '');
  const [uploadingResume, setUploadingResume] = useState(false);
  const [offerLetters, setOfferLetters] = useState([]);
  const { data: applicationsData = [] } = useQuery({
    queryKey: ['applications'],
    queryFn: () => api.get('/api/applications').then(res => res.data),
  });
  const { data: jobsData = [] } = useQuery({
    queryKey: ['jobs'],
    queryFn: () => api.get('/api/jobs').then(res => res.data),
  });
  const myApps = applicationsData;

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

  const handleSkillsSave = async () => {
    try {
      const skills = skillsInput.split(',').map(s => s.trim()).filter(s => s);
      await updateProfile({ skills });
      setEditingSkills(false);
      toast.success("Skills updated successfully!");
    } catch (error) {
      toast.error("Failed to update skills");
    }
  };

  const handleResumeUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size must be less than 10MB");
      return;
    }

    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Please upload PDF, DOC, or DOCX files only");
      return;
    }

    setUploadingResume(true);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const base64 = reader.result as string;
          console.log('File processed, size:', base64.length, 'characters, type:', file.type);
          await updateProfile({ resumeUrl: base64 });
          toast.success("Resume uploaded successfully!");
        } catch (error) {
          console.error('Upload error:', error);
          toast.error("Failed to upload resume");
        } finally {
          setUploadingResume(false);
        }
      };
      reader.onerror = () => {
        toast.error("Failed to read file");
        setUploadingResume(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      toast.error("Failed to process file");
      setUploadingResume(false);
    }
  };

  const downloadResume = () => {
    if (user?.resumeUrl) {
      try {
        const [mimePart, base64Data] = user.resumeUrl.split(',');
        const mimeType = mimePart.split(':')[1].split(';')[0];
        
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: mimeType });
        
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `resume_${user.name || 'candidate'}.${mimeType === 'application/pdf' ? 'pdf' : mimeType.includes('word') ? 'docx' : 'doc'}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
      } catch (error) {
        console.error('Download error:', error);
        toast.error("Failed to download resume");
      }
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
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}</p>
        </div>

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
                <p className="text-2xl font-bold">{jobsData.length}</p>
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
            <div className="space-y-2">
              <Label>Skills:</Label>
              {editingSkills ? (
                <div className="flex gap-2">
                  <Input
                    value={skillsInput}
                    onChange={(e) => setSkillsInput(e.target.value)}
                    placeholder="Enter skills separated by commas"
                  />
                  <Button onClick={handleSkillsSave} size="sm">Save</Button>
                  <Button onClick={() => setEditingSkills(false)} variant="outline" size="sm">Cancel</Button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {user?.skills?.map((s) => (
                    <Badge key={s} variant="secondary">{s}</Badge>
                  ))}
                  <Button variant="outline" size="sm" onClick={() => setEditingSkills(true)}>
                    <Edit className="h-4 w-4 mr-1" /> Edit Skills
                  </Button>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label>Resume:</Label>
              <div className="flex gap-2">
                {user?.resumeUrl ? (
                  <Button variant="outline" size="sm" onClick={downloadResume}>
                    <Download className="h-4 w-4 mr-1" /> Download Resume
                  </Button>
                ) : (
                  <span className="text-sm text-muted-foreground">No resume uploaded</span>
                )}
                <label htmlFor="resume-upload">
                  <Button variant="outline" size="sm" asChild disabled={uploadingResume}>
                    <span>
                      {uploadingResume ? (
                        <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4 mr-1" />
                      )}
                      {uploadingResume ? 'Uploading...' : 'Upload Resume'}
                    </span>
                  </Button>
                </label>
                <input
                  id="resume-upload"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeUpload}
                  className="hidden"
                  disabled={uploadingResume}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Offer Letters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">My Offer Letters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {offerLetters.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">No offer letters received yet</p>
              ) : (
                offerLetters.map((letter) => (
                  <div key={letter.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div>
                      <p className="font-medium text-sm">{letter.jobTitle}</p>
                      <p className="text-xs text-muted-foreground">{letter.company} · Salary: {letter.salary}</p>
                      <p className="text-xs text-muted-foreground">Start Date: {letter.startDate}</p>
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
                const job = jobsData?.find((j) => j.id === app.jobId);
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
