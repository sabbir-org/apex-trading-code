import { app } from "electron";
import { update } from "./main";

export async function patch(data?: any) {
  console.log(data);
  try {
    await update((db) => {
      const similar = db.meta.patch === app.getVersion();
      if (similar) return;

      /**
       * patch starts here
       */

      /**
       * update patch version
       */
      db.meta.patch = app.getVersion();
    });

    return { success: true };
  } catch (err) {
    console.log(err);
    return { success: false };
  }
}
