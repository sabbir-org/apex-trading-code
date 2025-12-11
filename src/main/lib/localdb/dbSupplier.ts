import { TSupplier } from "@shared/models";
import { getDataBase, update } from "./main";

export async function getSuppliers(): Promise<TSupplier[]> {
  const db = await getDataBase();
  return db.data.suppliers;
}

export async function updateSupplier(supplier: TSupplier) {
  let message = "supplier added";
  try {
    await update((table) => {
      const idx = table.suppliers.findIndex((c) => c.id === supplier.id);
      if (idx >= 0) {
        table.suppliers[idx] = supplier;
        message = "supplier updated";
      } else table.suppliers.push(supplier);
    });
    return { success: true, message };
  } catch (err) {
    return { success: false, message: "Failed" };
  }
}

export async function trashSupplier(id: string) {
  try {
    await update((table) => {
      table.suppliers = table.suppliers.filter((eachSupplr) => eachSupplr.id !== id);
    });
    return { success: true, message: "supplier deleted" };
  } catch (err) {
    return { success: false };
  }
}
