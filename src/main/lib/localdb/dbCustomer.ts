import { TCustomer } from "@shared/models";
import { getDataBase, update } from "./main";

export async function getCustomers(): Promise<TCustomer[]> {
  const db = await getDataBase();
  return db.data.customers;
}

export async function updateCustomer(customer: TCustomer) {
  let message = "customer added";
  try {
    await update((table) => {
      const idx = table.customers.findIndex((eachCustmr) => eachCustmr.id === customer.id);
      if (idx >= 0) {
        table.customers[idx] = customer;
        message = "customer updated";
      } else table.customers.push(customer);
    });
    return { success: true, message };
  } catch (err) {
    return { success: false, message: "Failed" };
  }
}

export async function updateCustomerField(id: string, key: string, value: string | number) {
  try {
    await update((table) => {
      const customer = table.customers.find((eachCustmr) => eachCustmr.id === id);
      if (customer) customer[key] = value;
    });
    return { success: true };
  } catch (err) {
    return { success: false };
  }
}

export async function trashCustomer(id: string) {
  try {
    await update((table) => {
      table.customers = table.customers.filter((eachCustmr) => eachCustmr.id !== id);
    });
    return { success: true, message: "customer deleted" };
  } catch (err) {
    return { success: false };
  }
}
