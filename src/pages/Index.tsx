import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Briefcase, Users, Mic, BarChart3, ArrowRight } from "lucide-react";

export default function Index() {
  console.log("Index component rendering");
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Briefcase className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">HireAI</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/login"><Button variant="ghost">Sign In</Button></Link>
            <Link to="/signup"><Button>Get Started</Button></Link>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 max-w-3xl mx-auto leading-tight">
          AI-Powered Hiring Platform for Modern Teams
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Automate interviews, rank candidates intelligently, and hire faster with voice-based AI assessments.
        </p>
        <div className="flex gap-3 justify-center">
          <Link to="/signup"><Button size="lg">Start Hiring <ArrowRight className="h-4 w-4 ml-1" /></Button></Link>
          <Link to="/signup"><Button size="lg" variant="outline">Find Jobs</Button></Link>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Mic, title: "Voice Interviews", desc: "AI conducts technical interviews via voice, evaluating candidates in real-time." },
            { icon: BarChart3, title: "Smart Scoring", desc: "Automated scoring with detailed breakdowns across technical and soft skills." },
            { icon: Users, title: "Candidate Matching", desc: "Intelligent skill matching to shortlist the best candidates for each role." },
            { icon: Briefcase, title: "End-to-End Hiring", desc: "From job posting to offer letter, manage the entire pipeline in one place." },
          ].map((f) => (
            <div key={f.title} className="p-6 rounded-xl border border-border bg-card text-center space-y-3">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2025 HireAI. AI-powered hiring platform.
        </div>
      </footer>
    </div>
  );
}
