import {
  TCollection,
  TCustomer,
  TExpense,
  TProduct,
  TPurchase,
  TSale,
  TSaleProduct,
  TSupplier
} from "@shared/models";

declare global {
  interface Window {
    context: {
      /** --------------------- Products -----------------------------------*/

      getProducts: () => Promise<TProduct[]>;
      updateProduct: (product: TProduct) => Promise<{ success: boolean }>;
      reduceQuantity: (data: TSaleProduct) => Promise<{ success: boolean }>;
      restock: (data: {
        id: string;
        quantity: number;
        rate: number;
      }) => Promise<{ success: boolean; message: string }>;
      trashProduct: (id: string) => Promise<{ success: boolean; message: string }>;
      updateProductField: (id: string, key: string, value: string) => Promise<{ success: boolean }>;

      /** --------------------- Customers -----------------------------------*/

      getCustomers: () => Promise<TCustomer[]>;
      updateCustomer: (customer: TCustomer) => Promise<{ success: boolean; message: string }>;
      trashCustomer: (id: string) => Promise<{ success: boolean; message: string }>;
      updateCustomerField: (
        id: string,
        key: string,
        value: string | number
      ) => Promise<{ success: boolean }>;

      /** --------------------- Suppliers -----------------------------------*/

      getSuppliers: () => Promise<TSupplier[]>;
      updateSupplier: (customer: TSupplier) => Promise<{ success: boolean; message: string }>;
      trashSupplier: (id: string) => Promise<{ success: boolean; message: string }>;

      /** --------------------- Sales -----------------------------------*/

      getSales: () => Promise<TSale[]>;
      updateSale: (sale: TSale) => Promise<{ success: boolean; message: string }>;
      trashSale: (id: string) => Promise<{ success: boolean; message: string }>;

      /** --------------------- Purchases -----------------------------------*/

      getPurchases: () => Promise<TPurchase[]>;
      updatePurchase: (customer: TPurchase) => Promise<{ success: boolean; message: string }>;
      trashPurchase: (id: string) => Promise<{ success: boolean; message: string }>;

      /** --------------------- Extra -----------------------------------*/

      /** expense */
      getExpenses: () => Promise<TExpense[]>;
      updateExpense: (expense: TExpense) => Promise<{ success: boolean }>;

      /** collection */
      getCollections: () => Promise<TCollection[]>;
      addToCollection: (data: TCollection) => Promise<{ success: boolean }>;

      /** --------------------- Cloud ------------------------------------- */

      readFromDrive: () => Promise<{
        success: boolean;
        userData?: any;
        content?: any;
        message: string;
      }>;
      uploadToDrive: () => Promise<{ success: boolean; message: string }>;
      login: () => Promise<{ success: boolean; message: string }>;
      verify: () => Promise<{ success: boolean; message: string; data?: any }>;
      onBackupComplete: (cb: (data: { time: number; message: string }) => void) => void;

      /** --------------------- Ledger ------------------------------------- */
      getLedger: () => Promise<any[]>;
      updateLedger: (invoice: any) => Promise<{ success: boolean }>;
      trashMemo: (invoiceId: string) => Promise<{ success: boolean }>;

      /** --------------------- Updates and db ----------------------------*/
      reloadDatabase: () => Promise<void>;
      patch: (data?: any) => Promise<{ success: boolean }>;
      hasNewUpdate: () => Promise<{ success: boolean; message: string; version: number }>;
      checkForUpdates: () => void;
      restartApp: () => void;
      onUpdateStatus: (callback: (event: any, message: string) => void) => void;
      onDownloadProgress: (callback: (event: any, progress: any) => void) => void;

      /** --------------------- License ------------------------------------- */

      getBiosUUID: () => Promise<string | null>;
      checkLicense: () => Promise<{ success: boolean; message: string; code: number }>;
      verifyLicense: (key: string) => Promise<{ success: boolean; message: string; code: number }>;
    };
  }
}
