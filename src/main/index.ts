import { electronApp, is, optimizer } from "@electron-toolkit/utils";
import AutoLaunch from "auto-launch";
import { app, BrowserWindow, ipcMain, shell } from "electron";
import { join } from "path";
import icon from "../../resources/icon.png?asset";

import {
  getCustomers,
  trashCustomer,
  updateCustomer,
  updateCustomerField
} from "./lib/localdb/dbCustomer";

import { authWindow, login, verify } from "./lib/cloud/auth";
import { readFromDrive, uploadToDrive } from "./lib/cloud/drive";
import { addToCollection, getCollections, getExpenses, updateExpense } from "./lib/localdb/dbExtra";
import {
  getProducts,
  reduceQuantity,
  restock,
  trashProduct,
  updateProduct,
  updateProductField
} from "./lib/localdb/dbProduct";
import { getPurchases, trashPurchase, updatePurchase } from "./lib/localdb/dbPurchase";
import { getSales, trashSale, updateSale } from "./lib/localdb/dbSale";
import { getSuppliers, trashSupplier, updateSupplier } from "./lib/localdb/dbSupplier";

import { autoUpdater } from "electron-updater";
import { patch } from "./lib/localdb/dbPatch";
import { getDataBase, reloadDatabase } from "./lib/localdb/main";
import { hasNewUpdate } from "./lib/updater/handlers";

export let mainWindow: BrowserWindow;
function createWindow(): void {
  mainWindow = new BrowserWindow({
    title: "Apex Trading",
    icon: is.dev
      ? join(__dirname, "../../resources/icon.png")
      : join(__dirname, "../build/icon.ico"),

    width: is.dev ? 1600 : 1500,
    minWidth: 475,
    height: 1000,
    minHeight: 475,
    resizable: true,
    maximizable: true,
    fullscreenable: true,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === "linux" ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, "../preload/index.js"),
      sandbox: true,
      contextIsolation: true
    }
  });

  mainWindow.setMenu(null);

  mainWindow.on("ready-to-show", () => {
    mainWindow.show();
  });

  // check if any issue. any memory lick etc
  mainWindow.on("closed", () => {
    if (authWindow) {
      authWindow.close();
    }
  });

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url);
    return { action: "deny" };
  });

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env["ELECTRON_RENDERER_URL"]) {
    mainWindow.loadURL(process.env["ELECTRON_RENDERER_URL"]);
  } else {
    mainWindow.loadFile(join(__dirname, "../renderer/index.html"));
  }

  mainWindow.once("ready-to-show", () => {
    if (is.dev) return;
    setInterval(periodicBackupCheck, 1 * 60 * 1000);
  });

  is.dev && mainWindow.webContents.openDevTools({ mode: "right" });
}

/**
 * auto start
 */

function autoStart() {
  const autoLauncher = new AutoLaunch({
    name: "MyElectronApp",
    path: app.getPath("exe") // path to your app executable
  });

  autoLauncher.isEnabled().then((isEnabled) => {
    if (!isEnabled) autoLauncher.enable();
  });
}

/** ---------------- Dev Mode Fake Update Simulator ----------------  */
function simulateDevUpdate() {
  if (!mainWindow) return;

  setTimeout(() => mainWindow.webContents.send("update-status", "Checking for update..."), 1);

  setTimeout(() => mainWindow.webContents.send("update-status", "Downloading..."), 2000);

  let percent = 0;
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
        mainWindow.webContents.send("update-status", "Update now");
      }
    }, 50);
  }, 2000);
}

/** ---------------- Backup control ---------------- */
async function periodicBackupCheck() {
  const db = await getDataBase();
  const { lastUpdated, lastBackup } = db.data.meta;

  if (lastUpdated > lastBackup || !lastBackup) {
    await uploadToDrive();

    db.data.meta.lastBackup = Date.now();
    await db.write();

    // ▶ notify UI
    mainWindow.webContents.send("backup:complete", {
      time: Date.now(),
      message: "auto saved"
    });
  }
}

/** ---------------- AutoUpdater Events ---------------- */

autoUpdater.on("checking-for-update", () => {
  mainWindow.webContents.send("update-status", "Checking for update...");
});

autoUpdater.on("update-available", () => {
  mainWindow.webContents.send("update-status", "Downloading...");
});

autoUpdater.on("update-not-available", () => {
  mainWindow.webContents.send("update-status", "Update not available.");
});

autoUpdater.on("error", (err) => {
  mainWindow.webContents.send("update-status", `Error in auto-updater: ${err}`);
});

autoUpdater.on("download-progress", (progressObj) => {
  mainWindow.webContents.send("download-progress", progressObj);
});

autoUpdater.on("update-downloaded", () => {
  mainWindow.webContents.send("update-status", "Update now");
});

/** ---------------------------- Handlers ------------------------- */

app.whenReady().then(() => {
  electronApp.setAppUserModelId("com.electron");

  app.on("browser-window-created", (_, window) => {
    optimizer.watchWindowShortcuts(window);
  });

  /** --------------------- Electron updater -----------------------------------*/
  ipcMain.handle("patch", async (_, data) => await patch(data));
  ipcMain.handle("hasNewUpdate", async () => await hasNewUpdate());
  ipcMain.handle("checkForUpdates", () => {
    is.dev ? simulateDevUpdate() : autoUpdater.checkForUpdates();
  });
  ipcMain.handle("restartApp", () => autoUpdater.quitAndInstall());

  /** --------------------- Products -----------------------------------*/
  ipcMain.handle("getProducts", async () => await getProducts());
  ipcMain.handle("updateProduct", async (_, product) => await updateProduct(product));
  ipcMain.handle("reduceQuantity", async (_, data) => await reduceQuantity(data));
  ipcMain.handle("restock", async (_, data) => await restock(data));
  ipcMain.handle("trashProduct", async (_, id: string) => await trashProduct(id));
  ipcMain.handle(
    "updateProductField",
    async (_, id: string, key: string, value: string) => await updateProductField(id, key, value)
  );

  /** --------------------- Customers ------------------------------------ */
  ipcMain.handle("getCustomers", async () => await getCustomers());
  ipcMain.handle("updateCustomer", async (_, customer) => await updateCustomer(customer));
  ipcMain.handle("trashCustomer", async (_, id: string) => await trashCustomer(id));
  ipcMain.handle(
    "updateCustomerField",
    async (_, id: string, key: string, value: string) => await updateCustomerField(id, key, value)
  );

  /** --------------------- Suppliers ------------------------------------ */
  ipcMain.handle("getSuppliers", async () => await getSuppliers());
  ipcMain.handle("updateSupplier", async (_, supplier) => await updateSupplier(supplier));
  ipcMain.handle("trashSupplier", async (_, id: string) => await trashSupplier(id));

  /** --------------------- Sales ------------------------------------ */
  ipcMain.handle("getSales", async () => await getSales());
  ipcMain.handle("updateSale", async (_, sale) => await updateSale(sale));
  ipcMain.handle("trashSale", async (_, id: string) => await trashSale(id));

  /** --------------------- Purchases ------------------------------------ */
  ipcMain.handle("getPurchases", async () => await getPurchases());
  ipcMain.handle("updatePurchase", async (_, purchase) => await updatePurchase(purchase));
  ipcMain.handle("trashPurchase", async (_, id: string) => await trashPurchase(id));

  /** --------------------- Extra ------------------------------------ */
  ipcMain.handle("getExpenses", async () => await getExpenses());
  ipcMain.handle("updateExpense", async (_, expense) => await updateExpense(expense));

  ipcMain.handle("getCollections", async () => await getCollections());
  ipcMain.handle("addToCollection", async (_, data) => await addToCollection(data));

  /** --------------------- Cloud ------------------------------------- */
  ipcMain.handle("readFromDrive", async () => await readFromDrive());
  ipcMain.handle("uploadToDrive", async () => await uploadToDrive());
  ipcMain.handle("login", async () => await login());
  ipcMain.handle("verify", async () => await verify());
  ipcMain.handle("reloadDatabase", async () => await reloadDatabase());

  createWindow();
  !is.dev && autoStart();
  // verify().catch(console.error)

  app.on("activate", function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
