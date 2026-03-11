import { useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { mockScores } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function InterviewResults() {
  const { id } = useParams();
  // Use first mock score for demo
  const score = mockScores[0];

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Interview Results</h1>
          <p className="text-muted-foreground">Application #{id}</p>
        </div>

        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-2">
              <span className="text-3xl font-bold text-primary">{score.grade}</span>
            </div>
            <CardTitle>Overall Score: {score.overallScore}/100</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Technical Knowledge</span>
                  <span className="font-medium">{score.technicalScore}%</span>
                </div>
                <Progress value={score.technicalScore} />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Communication</span>
                  <span className="font-medium">{score.communicationScore}%</span>
                </div>
                <Progress value={score.communicationScore} />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Problem Solving</span>
                  <span className="font-medium">{score.problemSolvingScore}%</span>
                </div>
                <Progress value={score.problemSolvingScore} />
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <h3 className="font-semibold mb-2">Feedback</h3>
              <p className="text-sm text-muted-foreground">{score.feedback}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
