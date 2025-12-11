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

export async function restock(data: TProduct) {
  try {
    await update((table) => {
      const product = table.products.find((eachProd) => eachProd.id === data.id);

      if (product) {
        const { costLast, cost, stockLast, stock } = product;

        const dataCost = data.rate * data.quantity;
        let latestRate = 0;

        if (product.quantity === 0) {
          product.stockLast = 0;
          product.costLast = 0;
          latestRate = data.rate;
        } else {
          product.stockLast += stock;
          product.costLast += cost;
          latestRate = (costLast + cost + dataCost) / (stockLast + stock + data.quantity);
        }
        product.stock = data.quantity;
        product.cost = dataCost;
        product.rate = Number(latestRate.toFixed(2));
        product.quantity += data.quantity;
      }
    });
    return { success: true, message: "Product restocked" };
  } catch (err) {
    console.log(err);
    return { success: false, message: "Failed to restock" };
  }
}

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
