import { TPurchase } from "@shared/models";
import { getDataBase, update } from "./main";

export async function getPurchases(): Promise<TPurchase[]> {
  const db = await getDataBase();
  return db.data.purchases;
}

export async function updatePurchase(purchase: TPurchase) {
  try {
    await update((table) => {
      const idx = table.purchases.findIndex((eachPurcs) => eachPurcs.id === purchase.id);
      if (idx >= 0) table.purchases[idx] = purchase;
      else {
        /**
         * put purchase data to purchase table
         */
        table.purchases.push(purchase);

        /**
         * update product stock
         * recalculate rate
         */

        purchase.products.map((purData) => {
          const product = table.products.find((eachProd) => eachProd.id === purData.productId);

          if (!product) return;

          const calcCost = purData.rate * purData.quantity;

          if (product.quantity <= 0) {
            product.cost = calcCost;
            product.stock = purData.quantity;
          } else {
            product.cost += calcCost;
            product.stock += purData.quantity;
          }

          product.quantity += purData.quantity;
          product.rate = Math.floor(product.cost / product.stock);
        });

        /**
         * update supplier info
         */

        const supplier = table.suppliers.find((eachSuplr) => eachSuplr.id === purchase.supplierId);

        if (supplier) {
          supplier.totalSale += purchase.billAmount;
          supplier.totalPaid += purchase.paid;
          supplier.lastSale = purchase.billingDate;
        }
      }
    });
    return { success: true };
  } catch (err) {
    return { success: false };
  }
}

/**
 * delete purchase in on hold because of stock and price manage
 */

export async function trashPurchase(id: string) {
  console.log(id);
}
