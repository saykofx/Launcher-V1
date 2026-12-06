"use client";

import { useEffect, useState } from "react";
import { listen } from "@tauri-apps/api/event";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useDownloadStore } from "../../stores/download";
import { useNavigate } from "react-router-dom";

export function Downloading() {
  const [downloadedGB, setDownloadedGB] = useState(0);
  const [totalGB, setTotalGB] = useState<any>();
  const [progress, setProgress] = useState(0);
  const [currentFile, setCurrentFile] = useState("");
  const [phase, setPhase] = useState<"downloading" | "extracting" | "finished">(
    "downloading",
  );
  const [extractProgress, setExtractProgress] = useState({
    current: 0,
    total: 0,
  });

  const { cancelDownload } = useDownloadStore();
  const nav = useNavigate();

  useEffect(() => {
    const unlistenProgress = listen("download-progress", (event: any) => {
      const { downloadedGB, progress, currentFile, totalBytes } = event.payload;
      setDownloadedGB(downloadedGB);
      setProgress(progress);
      setCurrentFile(currentFile || "");
      setTotalGB((totalBytes / 1024 ** 3).toFixed(2));
      setPhase("downloading");
    });

    const unlistenExtract = listen("extract-progress", (event: any) => {
      const { currentFile, index, total } = event.payload;
      setCurrentFile(currentFile);
      setPhase("extracting");
      setExtractProgress({ current: index, total });
    });

    const unlistenFinish = listen("download-finished", () => {
      setProgress(100);
      setPhase("finished");
      setCurrentFile("Download completed successfully!");
    });

    const unlistenCancel = listen("download-cancelled", () => {
      nav("/download");
    });

    const unlistenError = listen("download-error", (event: any) => {
      alert(`Download error: ${event.payload}`);
      nav("/download");
    });

    return () => {
      unlistenProgress.then((f) => f());
      unlistenExtract.then((f) => f());
      unlistenFinish.then((f) => f());
      unlistenCancel.then((f) => f());
      unlistenError.then((f) => f());
    };
  }, [nav]);

  const getPhaseText = () => {
    switch (phase) {
      case "downloading":
        return "Downloading";
      case "extracting":
        return "Extracting";
      case "finished":
        return "Completed";
    }
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="min-h-screen px-8 py-8 text-white"
    >
      <div className="mb-6 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-6 py-5">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold">{getPhaseText()}</h2>
            <p className="text-sm text-white/60 max-w-2xl">
              {currentFile || "Preparing download..."}
            </p>
          </div>
        </div>
        {phase !== "finished" && (
          <button
            onClick={() => {
              cancelDownload();
              nav("/download");
            }}
            className="rounded-md cursor-pointer bg-red-600 hover:bg-red-500 transition px-4 py-2 text-sm font-medium flex items-center gap-2"
          >
            <X size={16} />
            Cancel
          </button>
        )}

        {phase === "finished" && (
          <div className="text-center">
            <button
              onClick={() => nav("/download")}
              className="rounded-md bg-blue-600 hover:bg-blue-500 transition px-6 py-2 text-sm font-medium"
            >
              Go Back
            </button>
          </div>
        )}
      </div>

      {phase !== "finished" && (
        <div className="mb-6 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-6 py-5">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold">Warning</h2>
              <p className="text-sm text-white/60 max-w-2xl">
                Closing the launcher or switching tabs may cause issues with
                downloading. If you wish to stop downloading, press the "Cancel"
                button above.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-white/10 bg-white/5 px-6 py-6 mb-4">
        <div className="mb-4">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-white/80">
              {phase === "downloading"
                ? "Download Progress"
                : phase === "extracting"
                  ? "Extracting Files"
                  : "Complete"}
            </span>
            <span className="text-sm font-medium text-white/80">
              {phase === "downloading" && `${Math.floor(progress)}%`}
              {phase === "extracting" &&
                extractProgress.total > 0 &&
                `${extractProgress.current} / ${extractProgress.total} files`}
              {phase === "finished" && "100%"}
            </span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width:
                  phase === "downloading"
                    ? `${progress}%`
                    : phase === "extracting" && extractProgress.total > 0
                      ? `${(extractProgress.current / extractProgress.total) * 100}%`
                      : "100%",
              }}
              transition={{ duration: 0.3 }}
              className={`h-full rounded-full ${
                phase === "finished" ? "bg-green-500" : "bg-blue-500"
              }`}
            />
          </div>
        </div>

        {phase === "downloading" && (
          <div className="grid grid-cols-1 gap-4 mt-6">
            <div className="rounded-lg border w-full border-white/10 bg-white/5 px-4 py-3">
              <p className="text-xs text-white/50 mb-1">Downloaded</p>
              <p className="text-xl font-semibold">
                {downloadedGB.toFixed(2)} GB
                <span className="text-sm text-white/50 ml-1">
                  / {totalGB} GB
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
