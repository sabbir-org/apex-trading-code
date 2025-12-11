import { TSale } from "@shared/models";
import { increaseQuantity } from "./dbProduct";
import { getDataBase, update } from "./main";

export async function getSales(): Promise<TSale[]> {
  const db = await getDataBase();
  return db.data.sales;
}

export async function updateSale(sale: TSale) {
  try {
    await update((table) => {
      const idx = table.sales.findIndex((eachSale) => eachSale.id === sale.id);
      if (idx >= 0) table.sales[idx] = sale;
      else {
        /**
         * put sale data to purchase table
         */
        table.sales.push(sale);

        /**
         * update product stock
         */

        sale.products.map((saleProd) => {
          const product = table.products.find((eachProd) => eachProd.id === saleProd.productId);

          if (product) {
            product.quantity -= saleProd.quantity;
          }
        });

        /**
         * update customer info
         */

        const customer = table.customers.find(
          (eachCustomer) => eachCustomer.id === sale.customerId
        );

        if (customer) {
          customer.totalPurchase += sale.billAmount;
          customer.totalPaid += sale.paid;
          customer.lastPurchase = sale.billingDate;
        }
      }
    });
    return { success: true };
  } catch (err) {
    return { success: false };
  }
}

export async function trashSale(id: string) {
  try {
    await update((table) => {
      const sale = table.sales.find((eachSale) => eachSale.id === id);
      if (!sale) return;

      const customer = table.customers.find((eachCustomer) => eachCustomer.id === sale.customerId);

      if (customer) {
        customer.totalPurchase -= sale.billAmount;
        customer.totalPaid -= sale.paid;
      }

      sale.products.map((saleProduct) => {
        increaseQuantity(saleProduct);
      });

      table.sales = table.sales.filter((eachSale) => eachSale.id !== sale.id);
    });
    return { success: true, message: "sale deleted" };
  } catch (err) {
    return { success: false };
  }
}
