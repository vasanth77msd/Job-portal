import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { mockJobs } from "@/data/mock";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Search, MapPin, Briefcase, DollarSign } from "lucide-react";

export default function JobListings() {
  const [search, setSearch] = useState("");
  const { toast } = useToast();

  const filtered = mockJobs.filter(
    (j) =>
      j.status === "open" &&
      (j.title.toLowerCase().includes(search.toLowerCase()) ||
        j.requiredSkills.some((s) => s.toLowerCase().includes(search.toLowerCase())))
  );

  const handleApply = (jobTitle: string) => {
    toast({ title: "Application submitted!", description: `Applied for ${jobTitle}` });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Job Listings</h1>
          <p className="text-muted-foreground">Browse and apply for open positions</p>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by title or skill..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>

        <div className="grid gap-4">
          {filtered.map((job) => (
            <Card key={job.id}>
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <h3 className="text-lg font-semibold">{job.title}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" />{job.company}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{job.location}</span>
                      {job.salary && <span className="flex items-center gap-1"><DollarSign className="h-3.5 w-3.5" />{job.salary}</span>}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {job.requiredSkills.map((s) => (
                        <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant="outline" className="capitalize">{job.experienceLevel}</Badge>
                    <Button onClick={() => handleApply(job.title)}>Apply Now</Button>
                    <span className="text-xs text-muted-foreground">{job.applicantCount} applicants</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-8">No jobs found matching your search.</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
