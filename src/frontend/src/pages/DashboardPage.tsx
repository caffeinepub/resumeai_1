import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useNavigate } from "@tanstack/react-router";
import {
  Calendar,
  Download,
  Edit2,
  FileText,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Resume } from "../backend";
import { Layout } from "../components/Layout";
import {
  useCanCreateResume,
  useDeleteResume,
  useGetAllResumes,
  useGetCurrentPlan,
} from "../hooks/useQueries";

function ResumeCard({
  resume,
  index,
  onDelete,
}: {
  resume: Resume;
  index: number;
  onDelete: (id: string) => void;
}) {
  const navigate = useNavigate();
  const ocidIndex = index + 1;

  return (
    <div
      className="bg-card border border-border rounded-2xl p-6 card-hover group"
      data-ocid={`dashboard.resume.item.${ocidIndex}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-base truncate mb-2">
            {resume.title || "Untitled Resume"}
          </h3>
          <Badge
            variant="secondary"
            className="text-xs capitalize border border-border"
          >
            {resume.template || "classic"}
          </Badge>
        </div>
        <div className="w-10 h-12 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 ml-3 group-hover:bg-primary/15 transition-colors">
          <FileText className="w-5 h-5 text-primary" />
        </div>
      </div>

      {resume.personalInfo?.name && (
        <p className="text-sm text-muted-foreground mb-1 truncate">
          {resume.personalInfo.name}
        </p>
      )}

      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-5">
        <Calendar className="w-3 h-3" />
        <span>
          {resume.id
            ? new Date(
                Number.parseInt(resume.id.split("_")[1] || "0"),
              ).toLocaleDateString()
            : "—"}
        </span>
      </div>

      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          className="flex-1 border-border hover:border-primary/40 hover:text-primary"
          onClick={() => navigate({ to: `/resume/${resume.id}/edit` })}
          data-ocid={`dashboard.resume.edit_button.${ocidIndex}`}
        >
          <Edit2 className="w-3.5 h-3.5 mr-1.5" /> Edit
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="flex-1 border-border hover:border-primary/40 hover:text-primary"
          onClick={() => navigate({ to: `/resume/${resume.id}` })}
          data-ocid={`dashboard.resume.download_button.${ocidIndex}`}
        >
          <Download className="w-3.5 h-3.5 mr-1.5" /> View
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="border-border text-destructive hover:bg-destructive hover:text-destructive-foreground hover:border-destructive"
          onClick={() => onDelete(resume.id)}
          data-ocid={`dashboard.resume.delete_button.${ocidIndex}`}
        >
          <Trash2 className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  );
}

export function DashboardPage() {
  const navigate = useNavigate();
  const { data: resumes, isLoading } = useGetAllResumes();
  const { data: plan } = useGetCurrentPlan();
  const { data: canCreate } = useCanCreateResume();
  const deleteResume = useDeleteResume();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const isPro = plan?.planName?.toLowerCase().includes("pro");
  const resumeCount = resumes?.length ?? 0;
  const resumeLimit = plan ? Number(plan.resumeLimit) : 2;

  const handleConfirmDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteResume.mutateAsync(deleteId);
      toast.success("Resume deleted");
    } catch {
      toast.error("Failed to delete resume");
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <Layout>
      <div className="p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="font-serif text-4xl font-bold mb-2">My Resumes</h1>
            <div className="flex items-center gap-3">
              <Badge
                variant={isPro ? "default" : "secondary"}
                className={
                  isPro ? "bg-primary text-primary-foreground border-0" : ""
                }
              >
                {isPro ? "Pro Plan" : "Free Plan"}
              </Badge>
              {!isPro && (
                <span className="text-sm text-muted-foreground">
                  {resumeCount} / {resumeLimit} resumes used
                </span>
              )}
            </div>
          </div>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <span>
                  <Button
                    onClick={() => navigate({ to: "/resume/new" })}
                    disabled={!canCreate}
                    data-ocid="dashboard.create_button"
                    className="gap-2 bg-primary text-primary-foreground font-semibold gold-glow-btn hover:opacity-90"
                  >
                    <Plus className="w-4 h-4" /> Create New Resume
                  </Button>
                </span>
              </TooltipTrigger>
              {!canCreate && (
                <TooltipContent>
                  <p>You&apos;ve reached your plan limit.</p>
                  <p className="text-xs text-muted-foreground">
                    Upgrade to Pro for unlimited resumes.
                  </p>
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* Content */}
        {isLoading ? (
          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="dashboard.loading_state"
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-2xl p-6 space-y-3"
              >
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-1/2" />
                <div className="flex gap-2 mt-4">
                  <Skeleton className="h-8 flex-1" />
                  <Skeleton className="h-8 flex-1" />
                  <Skeleton className="h-8 w-8" />
                </div>
              </div>
            ))}
          </div>
        ) : resumes && resumes.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume, i) => (
              <ResumeCard
                key={resume.id}
                resume={resume}
                index={i}
                onDelete={setDeleteId}
              />
            ))}
          </div>
        ) : (
          <div
            className="text-center py-28 border border-dashed border-border/60 rounded-2xl"
            data-ocid="dashboard.empty_state"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
              <FileText className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-serif text-2xl font-bold mb-2">
              No resumes yet
            </h3>
            <p className="text-muted-foreground mb-8 max-w-xs mx-auto leading-relaxed">
              Create your first AI-powered resume and start landing interviews.
            </p>
            <Button
              onClick={() => navigate({ to: "/resume/new" })}
              data-ocid="dashboard.create_button"
              className="bg-primary text-primary-foreground font-semibold gold-glow-btn hover:opacity-90 gap-2"
            >
              <Plus className="w-4 h-4" /> Create Your First Resume
            </Button>
          </div>
        )}
      </div>

      {/* Delete dialog */}
      <AlertDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <AlertDialogContent data-ocid="dashboard.resume.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Resume?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The resume will be permanently
              deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="dashboard.resume.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              data-ocid="dashboard.resume.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Layout>
  );
}
