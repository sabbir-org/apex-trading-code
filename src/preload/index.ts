import {
  TCollection,
  TCustomer,
  TExpense,
  TProduct,
  TPurchase,
  TSale,
  TSupplier
} from "@shared/models";
import { contextBridge, ipcRenderer } from "electron";

if (!process.contextIsolated) {
  throw new Error("contextIsolation must be enabled in the BrowserWindow");
}

try {
  contextBridge.exposeInMainWorld("context", {
    /** --------------------- Products -----------------------------------*/

    getProducts: () => ipcRenderer.invoke("getProducts"),
    updateProduct: (product: TProduct) => ipcRenderer.invoke("updateProduct", product),
    restock: (data) => ipcRenderer.invoke("restock", data),
    trashProduct: (id: string) => ipcRenderer.invoke("trashProduct", id),
    updateProductField: (id: string, key: string, value: string) =>
      ipcRenderer.invoke("updateProductField", id, key, value),

    /** --------------------- Customers -----------------------------------*/

    getCustomers: () => ipcRenderer.invoke("getCustomers"),
    updateCustomer: (customer: TCustomer) => ipcRenderer.invoke("updateCustomer", customer),
    trashCustomer: (id: string) => ipcRenderer.invoke("trashCustomer", id),
    updateCustomerField: (id: string, key: string, value: string | number) =>
      ipcRenderer.invoke("updateCustomerField", id, key, value),

    /** --------------------- Suppliers -----------------------------------*/

    getSuppliers: () => ipcRenderer.invoke("getSuppliers"),
    updateSupplier: (supplier: TSupplier) => ipcRenderer.invoke("updateSupplier", supplier),
    trashSupplier: (id: string) => ipcRenderer.invoke("trashSupplier", id),

    /** --------------------- Sales ------------------------------------ */

    getSales: () => ipcRenderer.invoke("getSales"),
    updateSale: (sale: TSale) => ipcRenderer.invoke("updateSale", sale),
    trashSale: (saleId: string) => ipcRenderer.invoke("trashSale", saleId),

    /** --------------------- Purchases ------------------------------------ */

    getPurchases: () => ipcRenderer.invoke("getPurchases"),
    updatePurchase: (purchase: TPurchase) => ipcRenderer.invoke("updatePurchase", purchase),
    trashPurchase: (purchase: TPurchase) => ipcRenderer.invoke("trashPurchase", purchase),

    /** --------------------- Extra ------------------------------------ */

    getExpenses: () => ipcRenderer.invoke("getExpenses"),
    updateExpense: (expense: TExpense) => ipcRenderer.invoke("updateExpense", expense),

    getCollections: () => ipcRenderer.invoke("getCollections"),
    addToCollection: (data: TCollection) => ipcRenderer.invoke("addToCollection", data),

    /** --------------------- Drive ------------------------------------ */

    readFromDrive: () => ipcRenderer.invoke("readFromDrive"),
    uploadToDrive: () => ipcRenderer.invoke("uploadToDrive"),
    login: () => ipcRenderer.invoke("login"),
    verify: () => ipcRenderer.invoke("verify"),
    onBackupComplete: (cb) => ipcRenderer.on("backup:complete", (_, data) => cb(data)),

    getLedger: () => ipcRenderer.invoke("getLedger"),
    updateLedger: (invoice: any) => ipcRenderer.invoke("updateLedger", invoice),
    trashMemo: (invoiceId: string) => ipcRenderer.invoke("trashMemo", invoiceId),

    /** --------------------- Updates and db ----------------------------*/

    reloadDatabase: () => ipcRenderer.invoke("reloadDatabase"),
    patch: (data?: any) => ipcRenderer.invoke("patch", data),
    hasNewUpdate: () => ipcRenderer.invoke("hasNewUpdate"),
    checkForUpdates: () => ipcRenderer.invoke("checkForUpdates"),
    restartApp: () => ipcRenderer.invoke("restartApp"),
    onUpdateStatus: (callback) => ipcRenderer.on("update-status", callback),
    onDownloadProgress: (callback) => ipcRenderer.on("download-progress", callback),

    /** --------------------- License ------------------------------------- */
    getBiosUUID: () => ipcRenderer.invoke("getBiosUUID"),
    checkLicense: () => ipcRenderer.invoke("checkLicense"),
    verifyLicense: (key: string) => ipcRenderer.invoke("verifyLicense", key)
  });
} catch (error) {
  console.error(error);
}
