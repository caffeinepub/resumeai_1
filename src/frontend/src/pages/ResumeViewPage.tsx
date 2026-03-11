import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Download, Edit2, Loader2 } from "lucide-react";
import { ResumeRenderer } from "../components/ResumeTemplates";
import { useGetResume } from "../hooks/useQueries";
import { useTrackDownload } from "../hooks/useQueries";

export function ResumeViewPage() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/resume/$id" });
  const { data: resume, isLoading } = useGetResume(id);
  const trackDownload = useTrackDownload();

  const handleDownload = async () => {
    if (!resume) return;
    await trackDownload.mutateAsync(resume.id);
    window.print();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-4xl mx-auto space-y-4">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-[600px] w-full rounded-xl" />
        </div>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Resume not found.</p>
          <Button onClick={() => navigate({ to: "/dashboard" })}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Toolbar */}
      <div className="no-print sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate({ to: "/dashboard" })}
            >
              <ArrowLeft className="w-4 h-4 mr-1.5" /> Dashboard
            </Button>
            <span className="text-muted-foreground">/</span>
            <span className="font-medium text-sm truncate max-w-48">
              {resume.title || "Resume"}
            </span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ to: `/resume/${id}/edit` })}
              data-ocid="resume.edit_button"
            >
              <Edit2 className="w-4 h-4 mr-1.5" /> Edit
            </Button>
            <Button
              size="sm"
              onClick={handleDownload}
              disabled={trackDownload.isPending}
              data-ocid="resume.download_button"
            >
              {trackDownload.isPending ? (
                <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-1.5" />
              )}
              Download PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Resume Content */}
      <div className="py-8 px-4">
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
          <ResumeRenderer resume={resume} />
        </div>
      </div>
    </div>
  );
}
