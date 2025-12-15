import { is } from "@electron-toolkit/utils";
import { app } from "electron";
import { autoUpdater } from "electron-updater";
import yaml from "js-yaml";
import { mainWindow } from "./../../index";

export async function hasNewUpdate() {
  const url = "https://github.com/sabbir-org/apex-trading/releases/latest/download/latest.yml";

  let newVersion = false;
  let version = 0;
  try {
    const response = await fetch(url);
    const asText = await response.text();
    const data = yaml.load(asText);
    newVersion = data.version !== app.getVersion();
    version = data.version;
  } catch (err) {
    console.log(err);
  }
  return {
    success: newVersion,
    message: (newVersion && "New version") || "No new update",
    version
  };
}

/** ---------------- Dev Mode Fake Update Simulator ----------------  */
export function simulateDevUpdate() {
  if (!mainWindow) return;

  setTimeout(() => mainWindow.webContents.send("update-status", "Checking for update..."), 1);

  setTimeout(() => mainWindow.webContents.send("update-status", "Downloading..."), 2000);

  let percent = 0;
  let timer: NodeJS.Timeout | null = null;

  setTimeout(() => {
    const interval = setInterval(() => {
      percent += 0.5;
      mainWindow.webContents.send("download-progress", {
        percent,
        transferred: percent,
        total: 100,
        bytesPerSecond: 500
      });

      if (percent >= 100) {
        clearInterval(interval);
        if (timer) return;
        timer = setTimeout(() => {
          mainWindow.webContents.send("update-status", "Update now");
          timer = null;
        }, 1000 * 10);
      }
    }, 50);
  }, 2000);
}

/** ---------------- AutoUpdater Control ---------------- */
export async function updateHandler() {
  // autoUpdater.autoInstallOnAppQuit = false;

  is.dev ? simulateDevUpdate() : autoUpdater.checkForUpdates();
  setInterval(() => autoUpdater.checkForUpdates(), 1000 * 60 * 60 * 6);
}
