"use client";

import { invoke } from "@tauri-apps/api/core";
import { sendNotification } from "@tauri-apps/plugin-notification";

import { Window } from "@tauri-apps/api/window";
import { useLibraryStore } from "../../stores/library";
import { useConfigStore } from "../../stores/settings";
import { Build } from "../../vite-env";
import { Config } from "../config";
import { useUserStore } from "../../stores/user";
import { showToast } from "../../app/components/toaster";
import { api } from "../../lib/api";

const window = new Window("Main");

const lib = useLibraryStore.getState();

const { minimizeOnLaunch, editOnRelease, resetOnRelease, bubbleBuilds } =
  useConfigStore.getState();

const { email, password } = useUserStore.getState();

export const start = async (
  buildPath: string,
  isValidSession: () => boolean,
): Promise<boolean> => {
  const build: Build | undefined = lib.entries.get(buildPath);

  if (!build) {
    showToast.error(`No build found at path: ${buildPath}`);
    return false;
  }

  if (!isValidSession()) {
    showToast.error(`User is not authenticated.`);
    return false;
  }

  try {
    const normalizedPath = buildPath.replace("/", "\\");
    const fn = `${normalizedPath}\\FortniteGame\\Binaries\\Win64\\FortniteClient-Win64-Shipping.exe`;

    const fileExists = await invoke<boolean>("check_file_exists", {
      path: fn,
    });

    if (!fileExists) {
      console.warn(
        `[Invalid Build] Executable missing for version ${build.version}`,
      );
      return false;
    }

    const extraDllOptions: Record<string, string>[] = [];
    const customPaksLinks: string[] = [];

    if (Config.LAUNCH_OPTIONS.PAK_LINKS) {
      customPaksLinks.push(...Config.LAUNCH_OPTIONS.PAK_LINKS);
    }

    if (editOnRelease && Config.LAUNCH_OPTIONS.EDIT_ON_RELEASE_DLL) {
      extraDllOptions.push({
        editOnRelease: Config.LAUNCH_OPTIONS.EDIT_ON_RELEASE_DLL,
      });
    }

    if (resetOnRelease && Config.LAUNCH_OPTIONS.RESET_ON_RELEASE_DLL) {
      extraDllOptions.push({
        resetOnRelease: Config.LAUNCH_OPTIONS.RESET_ON_RELEASE_DLL,
      });
    }

    const paksResponse = await api.getPaks();
    const pakFilesWhitelist =
      paksResponse.success && paksResponse.data ? paksResponse.data : [];

    if (Config.LAUNCH_OPTIONS.BUBBLE_BUILDS != null && bubbleBuilds) {
      customPaksLinks.push(...Config.LAUNCH_OPTIONS.BUBBLE_BUILDS);
    }

    const backendUrl = Config.BACKEND_URL.replace("http://", "").replace(
      "https://",
      "",
    );

    console.log(backendUrl);

    await invoke("launch_game", {
      filePath: fn,
      email: email,
      password: password,
      redirectLink: Config.LAUNCH_OPTIONS.REDIRECT_DOWNLOAD || "",
      backend: backendUrl,
      injectExtraDlls: Config.LAUNCH_OPTIONS.DOWNLOAD_EXTRA_DLLS || false,
      extraDllLinks: Config.LAUNCH_OPTIONS.DLL_LINKS || [],
      useCustomPaks: Config.LAUNCH_OPTIONS.DOWNLOAD_PAKS || false,
      customPaksLinks: customPaksLinks,
      extraDllOptions: extraDllOptions,
      pakFilesWhitelist: pakFilesWhitelist,
    });

    lib.patch(build.version, { open: true });

    if (minimizeOnLaunch) {
      window.minimize();
    }

    sendNotification({
      title: `Launching ${Config.CURRENT_VERSION}`,
      body: `${Config.NAME} is now launching. If this is your first time launching, it may take a bit longer than usual. Thanks for playing!`,
    });

    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
};
