import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Clock, Download, FileText } from "lucide-react";
import { Layout } from "../components/Layout";
import { useGetAllResumes, useGetDownloadHistory } from "../hooks/useQueries";

export function DownloadHistoryPage() {
  const { data: history, isLoading: historyLoading } = useGetDownloadHistory();
  const { data: resumes, isLoading: resumesLoading } = useGetAllResumes();

  const isLoading = historyLoading || resumesLoading;

  const resumeMap = new Map((resumes ?? []).map((r) => [r.id, r]));

  const formatDate = (timestamp: bigint) => {
    const ms = Number(timestamp) / 1_000_000;
    return new Date(ms).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Layout>
      <div className="p-8 max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold">
              Download History
            </h1>
            <p className="text-muted-foreground text-sm">
              Track all your resume downloads
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={`item-${i}`} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : history && history.length > 0 ? (
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <Table data-ocid="history.table">
              <TableHeader>
                <TableRow>
                  <TableHead>Resume</TableHead>
                  <TableHead>Template</TableHead>
                  <TableHead>Downloaded</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((record) => {
                  const matchedResume = resumeMap.get(record.resumeId);
                  return (
                    <TableRow key={`${record.resumeId}-${record.timestamp}`}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-secondary flex items-center justify-center">
                            <FileText className="w-4 h-4 text-muted-foreground" />
                          </div>
                          <span className="font-medium">
                            {matchedResume?.title || "Deleted Resume"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {matchedResume ? (
                          <Badge variant="secondary" className="capitalize">
                            {matchedResume.template}
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground text-sm">
                            —
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        <div className="flex items-center gap-2">
                          <Download className="w-3.5 h-3.5" />
                          {formatDate(record.timestamp)}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div
            className="text-center py-24 border-2 border-dashed border-border rounded-xl"
            data-ocid="history.empty_state"
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-5">
              <Clock className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-display text-xl font-semibold mb-2">
              No downloads yet
            </h3>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto">
              When you download resumes, they'll appear here.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
