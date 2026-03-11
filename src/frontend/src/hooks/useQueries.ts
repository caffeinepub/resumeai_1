import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { DownloadRecord, Plan, Resume, UserProfile } from "../backend";
import { useActor } from "./useActor";

export function useGetAllResumes() {
  const { actor, isFetching } = useActor();
  return useQuery<Resume[]>({
    queryKey: ["resumes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllResumes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetResume(id: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Resume>({
    queryKey: ["resume", id],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getResume(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCanCreateResume() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["canCreateResume"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.canCreateResume();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCurrentPlan() {
  const { actor, isFetching } = useActor();
  return useQuery<Plan>({
    queryKey: ["currentPlan"],
    queryFn: async () => {
      if (!actor) return { planName: "free", resumeLimit: BigInt(2) };
      return actor.getCurrentPlan();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetDownloadHistory() {
  const { actor, isFetching } = useActor();
  return useQuery<DownloadRecord[]>({
    queryKey: ["downloadHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDownloadHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetUserProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["userProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateResume() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (resume: Resume) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.createResume(resume);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["resumes"] });
      qc.invalidateQueries({ queryKey: ["canCreateResume"] });
    },
  });
}

export function useUpdateResume() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (resume: Resume) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.updateResume(resume);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["resumes"] });
      qc.invalidateQueries({ queryKey: ["resume", variables.id] });
    },
  });
}

export function useDeleteResume() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.deleteResume(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["resumes"] });
      qc.invalidateQueries({ queryKey: ["canCreateResume"] });
    },
  });
}

export function useTrackDownload() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (resumeId: string) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.trackDownload(resumeId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["downloadHistory"] });
    },
  });
}

export function useUpgradeToPro() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not authenticated");
      return actor.upgradeToPro();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentPlan"] });
      qc.invalidateQueries({ queryKey: ["canCreateResume"] });
    },
  });
}
