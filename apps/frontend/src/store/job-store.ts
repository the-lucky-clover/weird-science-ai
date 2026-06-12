import { create } from "zustand";
import { Job, JobStatus } from "@weird-science/types";

interface JobStore {
  jobs: Job[];
  isConnected: boolean;
  backend: { host: string; port: number; authToken?: string } | null;
  addJob: (job: Omit<Job, "id" | "createdAt" | "status">) => string;
  updateJobStatus: (
    id: string,
    status: JobStatus,
    progress?: number,
    outputPath?: string,
    error?: string
  ) => void;
  setConnected: (connected: boolean) => void;
  setBackend: (backend: { host: string; port: number; authToken?: string } | null) => void;
  clearJobs: () => void;
}

let idCounter = 0;
const genId = () => `job_${Date.now()}_${++idCounter}`;

export const useJobStore = create<JobStore>((set) => ({
  jobs: [],
  isConnected: false,
  backend: null,

  addJob: (jobData) => {
    const id = genId();
    const job: Job = {
      ...jobData,
      id,
      status: "queued",
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ jobs: [job, ...state.jobs] }));
    return id;
  },

  updateJobStatus: (id, status, progress, outputPath, error) =>
    set((state) => ({
      jobs: state.jobs.map((j) =>
        j.id === id
          ? {
              ...j,
              status,
              progress: progress ?? j.progress,
              outputPath: outputPath ?? j.outputPath,
              error: error ?? j.error,
            }
          : j
      ),
    })),

  setConnected: (connected) => set({ isConnected: connected }),
  setBackend: (backend) => set({ backend }),
  clearJobs: () => set({ jobs: [] }),
}));
