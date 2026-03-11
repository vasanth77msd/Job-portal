import { useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { mockScores, mockJobs } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy } from "lucide-react";

export default function CandidateRankings() {
  const { jobId } = useParams();
  const job = mockJobs.find((j) => j.id === jobId);
  const rankings = [...mockScores].filter((s) => s.jobId === jobId).sort((a, b) => b.overallScore - a.overallScore);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Candidate Rankings</h1>
          <p className="text-muted-foreground">{job?.title} · {rankings.length} candidates interviewed</p>
        </div>

        <div className="grid gap-4">
          {rankings.map((score, idx) => (
            <Card key={score.id} className={idx === 0 ? "border-primary/50" : ""}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold bg-primary/10 text-primary">
                      {idx === 0 ? <Trophy className="h-5 w-5" /> : `#${idx + 1}`}
                    </div>
                    <div>
                      <p className="font-semibold">{score.candidateName}</p>
                      <p className="text-xs text-muted-foreground">Grade: {score.grade}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{score.overallScore}</p>
                    <p className="text-xs text-muted-foreground">/100</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Technical</p>
                    <Progress value={score.technicalScore} />
                    <p className="text-xs font-medium mt-0.5">{score.technicalScore}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Communication</p>
                    <Progress value={score.communicationScore} />
                    <p className="text-xs font-medium mt-0.5">{score.communicationScore}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Problem Solving</p>
                    <Progress value={score.problemSolvingScore} />
                    <p className="text-xs font-medium mt-0.5">{score.problemSolvingScore}%</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-3">{score.feedback}</p>
              </CardContent>
            </Card>
          ))}
          {rankings.length === 0 && (
            <p className="text-center text-muted-foreground py-8">No interviews completed yet.</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
