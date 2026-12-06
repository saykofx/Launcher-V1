import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ConfigState } from "../vite-env";
import { invoke } from "@tauri-apps/api/core";

export const useConfigStore = create<ConfigState>()(
  persist(
    (set) => ({
      minimizeOnLaunch: false,
      theme: "obsidian",

      editOnRelease: false,
      editAndRelease: false,
      resetOnRelease: false,
      alwaysOnTop: false,
      bubbleBuilds: false,

      setBubbleBuilds: (value) => set({ bubbleBuilds: value }),

      setEditOnRelease: (value) => set({ editOnRelease: value }),
      setEditAndRelease: (value) => set({ editAndRelease: value }),
      setResetOnRelease: (value) => set({ resetOnRelease: value }),

      setMinimizeOnLaunch: (value) => set({ minimizeOnLaunch: value }),
      setAlwaysOnTop: async (value) => {
        await invoke("set_always_on_top", { alwaysOnTop: value });
        set({ alwaysOnTop: value });
      },

      toggleMinimizeOnLaunch: () =>
        set((state) => ({ minimizeOnLaunch: !state.minimizeOnLaunch })),

      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "settings",
    },
  ),
);
