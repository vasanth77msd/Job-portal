import type { ApplicationStatus } from "@/types";
import { Badge } from "@/components/ui/badge";

const statusConfig: Record<ApplicationStatus, { label: string; className: string }> = {
  applied: { label: "Applied", className: "bg-info/10 text-info border-info/20" },
  shortlisted: { label: "Shortlisted", className: "bg-warning/10 text-warning border-warning/20" },
  interview_scheduled: { label: "Interview Scheduled", className: "bg-primary/10 text-primary border-primary/20" },
  interviewed: { label: "Interviewed", className: "bg-muted text-muted-foreground border-border" },
  selected: { label: "Selected", className: "bg-success/10 text-success border-success/20" },
  rejected: { label: "Rejected", className: "bg-destructive/10 text-destructive border-destructive/20" },
};

export function StatusBadge({ status }: { status?: ApplicationStatus }) {
  if (!status) return null;
  
  const config = statusConfig[status];
  if (!config) return <Badge variant="outline">Unknown</Badge>;
  
  return (
    <Badge variant="outline" className={config.className}>
      {config.label}
    </Badge>
  );
}
