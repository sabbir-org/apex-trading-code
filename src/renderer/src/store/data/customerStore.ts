import { useToastStore } from "@/store";
import { TCustomer } from "@shared/models";
import { create } from "zustand";

type State = {
  customers: TCustomer[];
  loading: boolean;
  error: string | null;
  selectedIds: string[];
  fetchCustomers: () => Promise<void>;
  updateCustomer: (customer: TCustomer) => Promise<{ success: boolean }>;
  trashCustomer: (id: string) => Promise<void>;
  getCustomerDetails: (id: string) => TCustomer | null;
  updateCustomerField: (
    id: string,
    key: string,
    value: string | number
  ) => Promise<{ success: boolean }>;
};

export const useCustomerStore = create<State>((set, get) => ({
  customers: [],
  loading: false,
  error: null,
  selectedIds: [],
  fetchCustomers: async () => {
    set({ loading: true, error: null });
    try {
      const customers = await window.context.getCustomers();
      set({ customers, loading: false });
    } catch (err: any) {
      set({ error: err.message || "Failed to load customers", loading: false });
    }
  },

  updateCustomer: async (customer) => {
    set({ loading: true, error: null });
    try {
      const res = await window.context.updateCustomer(customer);
      if (res.success) {
        await get().fetchCustomers();
        useToastStore.getState().toast("updatecustomer", "customer updated", "success");
        return { success: true };
      } else {
        set({ error: "Failed to add customer" });
      }
    } catch (err: any) {
      set({ error: err.message || "Failed to add customer" });
    } finally {
      set({ loading: false });
    }
    return { success: false };
  },

  trashCustomer: async (id) => {
    set({ loading: true, error: null });
    try {
      const res = await window.context.trashCustomer(id);
      if (res.success) {
        await get().fetchCustomers();
        useToastStore.getState().toast("deletecustomer", res.message, "success");
      }
    } catch (err: any) {
      set({ error: err.message || "Failed to delete customer" });
    } finally {
      set({ loading: false });
    }
  },

  getCustomerDetails: (id) => {
    if (get().customers.length === 0) return null;

    return get().customers.find((customer) => customer.id === id) || ({} as TCustomer);
  },

  updateCustomerField: async (id, key, value) => {
    try {
      const res = await window.context.updateCustomerField(id, key, value);
      if (res.success) {
        await get().fetchCustomers();
        return { success: true };
      } else {
        return { success: false };
      }
    } catch (err: any) {
      return { success: false };
    }
  }
}));
