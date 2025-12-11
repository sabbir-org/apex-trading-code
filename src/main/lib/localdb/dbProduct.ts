import { TProduct, TPurchaseProduct, TSaleProduct } from "@shared/models";
import { getDataBase, update } from "./main";

export async function getProducts(): Promise<TProduct[]> {
  const db = await getDataBase();
  return db.data.products;
}

export async function updateProduct(product: TProduct) {
  try {
    await update((table) => {
      const idx = table.products.findIndex((eachProd) => eachProd.id === product.id);
      if (idx >= 0) table.products[idx] = product;
      else table.products.push(product);
    });
    return { success: true };
  } catch (err) {
    return { success: false };
  }
}

// used by useFix hook
export async function updateProductField(id: string, key: string, value: string) {
  try {
    await update((table) => {
      const product = table.products.find((eachProd) => eachProd.id === id);
      if (product) product[key] = value;
    });
    return { success: true };
  } catch (err) {
    return { success: false };
  }
}

export async function restock(data: { id: string; quantity: number; rate: number }) {
  try {
    await update((table) => {
      const product = table.products.find((eachProd) => eachProd.id === data.id);

      if (product) {
        const calcCost = data.rate * data.quantity;

        if (data.quantity +)
        if (product.quantity === 0) {
          product.cost = calcCost;
          product.stock = data.quantity;
          product.rate = data.rate;
          product.quantity += data.quantity;
        } else {
          product.cost += calcCost;
          product.stock += data.quantity;

          const latestRate = product.cost / product.stock;
          product.rate = Number(latestRate.toFixed(2));
          product.quantity += data.quantity;
        }
      }
    });
    return { success: true, message: "Product restocked" };
  } catch (err) {
    console.log(err);
    return { success: false, message: "Failed to restock" };
  }
}
/**
 * used by
 * 1. trash sale from dbSale
 */
export async function increaseQuantity(data: TSaleProduct) {
  try {
    await update((table) => {
      const product = table.products.find((eachProd) => eachProd.id === data.productId);
      if (product) product.quantity += data.quantity;
    });
    return { success: true };
  } catch (err) {
    return { success: false };
  }
}

/**
 * not used
 */
export async function reduceQuantity(data: TSaleProduct | TPurchaseProduct) {
  try {
    await update((table) => {
      const product = table.products.find((eachProd) => eachProd.id === data.productId);
      if (product) product.quantity -= data.quantity;
    });
    return { success: true };
  } catch (err) {
    return { success: false };
  }
}

export async function trashProduct(id: string) {
  try {
    await update((table) => {
      table.products = table.products.filter((eachProd) => eachProd.id !== id);
    });
    return { success: true, message: "product deleted" };
  } catch (err) {
    return { success: false };
  }
}
