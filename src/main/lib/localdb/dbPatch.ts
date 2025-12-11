import { app } from "electron";
import { update } from "./main";

export async function patch(data?: any) {
  console.log(data);
  try {
    await update((db) => {
      const similar = db.meta.patch === app.getVersion();
      if (similar) return;

      if (db.stats) {
        delete db.stats;
        db.collection = [];
      }

      db.products.map((product) => {
        const arr = product.name.split(" ");
        const ext = arr.pop();
        if (ext === product.size) {
          product.name = arr.join(" ");
        }
      });

      db.meta.patch = app.getVersion();
    });

    return { success: true };
  } catch (err) {
    console.log(err);
    return { success: false };
  }
}
