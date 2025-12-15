import { useNotifyStore } from "@/store/ui/notifyStore";
import { useEffect, useRef, useState } from "react";

interface DownloadProgress {
  percent: number;
  transferred: number;
  total: number;
  bytesPerSecond: number;
}

/**
 * not used hook
 */
export const useAutoUpdate = () => {
  const [status, setStatus] = useState<string>("");
  const [progress, setProgress] = useState<DownloadProgress | null>(null);

  const lastUpdateRef = useRef<number>(0); // for throttle
  const { notify } = useNotifyStore();

  useEffect(() => {
    (async () => {
      const res = await window.context.hasNewUpdate();
      if (res.success) {
        window.context.checkForUpdates();
        notify("update");
      }
    })();

    window.context.onUpdateStatus((_event, message: string) => setStatus(message));
    window.context.onDownloadProgress((_event, progressObj: DownloadProgress) => {
      const now = Date.now();
      if (now - lastUpdateRef.current > 300) {
        lastUpdateRef.current = now;
        setProgress(progressObj);
      }
    });
  }, []);

  const restartApp = () => {
    window.context.restartApp();
  };

  return { status, progress, restartApp };
};
