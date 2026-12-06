import { create } from "zustand";
import { persist } from "zustand/middleware";
import { invoke } from "@tauri-apps/api/core";

type DownloadState = {
  path: string | null;
  progress: number;
  downloadedGB: number;
  totalGB: number;
  isDownloading: boolean;
  speed: number;
  speedHistory: number[];
  cancelToken: boolean;
  setPath: (path: string) => void;
  start: (totalGB: number) => void;
  updateProgress: (downloadedGB: number, speed?: number) => void;
  finish: () => void;
  reset: () => void;
  startDownload: (url: string) => Promise<void>;
  cancelDownload: () => void;
};

export const useDownloadStore = create<DownloadState>()(
  persist(
    (set, get) => ({
      path: null,
      progress: 0,
      downloadedGB: 0,
      totalGB: 0,
      isDownloading: false,
      speed: 0,
      speedHistory: [],
      cancelToken: false,

      setPath: (path) => set({ path }),

      start: (totalGB) =>
        set({
          isDownloading: true,
          totalGB,
          downloadedGB: 0,
          progress: 0,
          speed: 0,
          speedHistory: [],
          cancelToken: false,
        }),

      updateProgress: (downloadedGB, speed = 0) => {
        const { totalGB, speedHistory } = get();
        const progress = totalGB
          ? Math.min((downloadedGB / totalGB) * 100, 100)
          : 0;
        const newHistory = [...speedHistory.slice(-19), speed];
        set({
          downloadedGB,
          progress,
          speed,
          speedHistory: newHistory,
        });
      },

      finish: () =>
        set({
          isDownloading: false,
          progress: 100,
          speed: 0,
          speedHistory: [],
          cancelToken: false,
        }),

      reset: () =>
        set({
          path: null,
          progress: 0,
          downloadedGB: 0,
          totalGB: 0,
          isDownloading: false,
          speed: 0,
          speedHistory: [],
          cancelToken: false,
        }),

      cancelDownload: () => {
        set({ cancelToken: true });
        invoke("cancel_download").catch(console.error);
      },

      startDownload: async (url: string) => {
        const path = get().path;
        if (!path) return;

        set({
          isDownloading: true,
          downloadedGB: 0,
          progress: 0,
          speed: 0,
          speedHistory: [],
          cancelToken: false,
        });

        const onProgress = (event: any) => {
          if (get().cancelToken) return;
          const { downloadedGB, progress, speed } = event;
          set({
            downloadedGB,
            progress,
            speed,
            speedHistory: [...get().speedHistory.slice(-19), speed],
          });
        };

        const onCancelled = () => {
          set({ isDownloading: false });
        };

        window.addEventListener("download-progress", (event: any) =>
          onProgress(event.detail),
        );
        window.addEventListener("download-cancelled", onCancelled);

        try {
          set({ isDownloading: true });
          await invoke("download_build", { url, folderPath: path });
          if (!get().cancelToken) get().finish();
        } catch (e) {
          console.error(e);
          if (!get().cancelToken) set({ isDownloading: false });
        } finally {
          window.removeEventListener("download-progress", onProgress);
          window.removeEventListener("download-cancelled", onCancelled);
        }
      },
    }),
    {
      name: "storage:download",
      partialize: (state) => ({
        path: state.path,
        totalGB: state.totalGB,
      }),
    },
  ),
);
