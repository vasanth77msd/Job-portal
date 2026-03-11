import { useState } from "react";
import { useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mic, MicOff, Phone } from "lucide-react";

export default function VoiceInterview() {
  const { id } = useParams();
  const [status, setStatus] = useState<"ready" | "connecting" | "in_progress" | "completed">("ready");

  const startInterview = () => {
    setStatus("connecting");
    // Simulate connection to your Voice Assistant API
    setTimeout(() => setStatus("in_progress"), 2000);
  };

  const endInterview = () => {
    setStatus("completed");
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Voice Interview</h1>
          <p className="text-muted-foreground">Application #{id}</p>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle>AI Voice Interview</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6 py-8">
            {status === "ready" && (
              <>
                <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mic className="h-10 w-10 text-primary" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-lg font-medium">Ready to begin your interview?</p>
                  <p className="text-sm text-muted-foreground">Ensure your microphone is enabled. The AI will ask you 10 technical questions.</p>
                </div>
                <Button size="lg" onClick={startInterview}>
                  <Mic className="h-4 w-4 mr-2" />Start Interview
                </Button>
              </>
            )}

            {status === "connecting" && (
              <>
                <div className="h-24 w-24 rounded-full bg-warning/10 flex items-center justify-center animate-pulse">
                  <Phone className="h-10 w-10 text-warning" />
                </div>
                <p className="text-lg font-medium">Connecting to AI Interviewer...</p>
                <p className="text-sm text-muted-foreground">Please wait while we establish the connection.</p>
              </>
            )}

            {status === "in_progress" && (
              <>
                <div className="h-24 w-24 rounded-full bg-success/10 flex items-center justify-center">
                  <Mic className="h-10 w-10 text-success animate-pulse" />
                </div>
                <div className="text-center space-y-2">
                  <Badge className="bg-success text-success-foreground">Interview In Progress</Badge>
                  <p className="text-lg font-medium">Interview is active</p>
                  <p className="text-sm text-muted-foreground">Speak clearly into your microphone. The AI interviewer is listening.</p>
                </div>
                <Button size="lg" variant="destructive" onClick={endInterview}>
                  <MicOff className="h-4 w-4 mr-2" />End Interview
                </Button>
              </>
            )}

            {status === "completed" && (
              <>
                <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mic className="h-10 w-10 text-primary" />
                </div>
                <div className="text-center space-y-2">
                  <Badge variant="secondary">Completed</Badge>
                  <p className="text-lg font-medium">Interview Complete!</p>
                  <p className="text-sm text-muted-foreground">Your responses are being evaluated. Check the Results page for your scores.</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <h3 className="font-semibold mb-2">Interview Tips</h3>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Use a quiet environment for best audio quality</li>
              <li>Speak clearly and at a moderate pace</li>
              <li>Take a moment to think before answering</li>
              <li>The interview covers Python and SQL topics</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
