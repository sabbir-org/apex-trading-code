import { app } from "electron";
import { update } from "./main";

export async function patch(data?: any) {
  console.log(data);
  try {
    await update((db) => {
      const similar = db.meta.patch === app.getVersion();
      if (similar) return;

      if ((db as any).stats) {
        delete (db as any).stats;
        db.collection = [];
      }

      db.products.map((product) => {
        const arr = product.name.split(" ");
        const ext = arr.pop();
        if (ext === product.size) {
          product.name = arr.join(" ");
        }
      });

      db.products.map((product) => {
        delete (product as any).stockLast;
        delete (product as any).costLast;
        delete (product as any).trashed;
      });

      db.customers.map((customer) => {
        delete (customer as any).trashed;
      });
      db.suppliers.map((sup) => {
        delete (sup as any).trashed;
      });

      db.meta.patch = app.getVersion();
    });

    return { success: true };
  } catch (err) {
    console.log(err);
    return { success: false };
  }
}
