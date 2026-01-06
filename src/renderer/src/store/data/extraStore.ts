import { today } from "@/lib/utils";
import { TCollection, TExpense } from "@shared/models";
import { create } from "zustand";
import { useCustomerStore } from "./customerStore";
import { useProductStore } from "./productStore";
import { usePurchaseStore } from "./purchaseStore";
import { useSaleStore } from "./saleStore";
import { useSupplierStore } from "./supplierStore";

type State = {
  loading: boolean;
  error: string | null;
  expenses: TExpense[];
  collections: TCollection[];
  fetchExpenses: () => Promise<void>;
  getTodayExpense: () => TExpense[];
  getExpenseForMonth: (month: number, year: number) => TExpense[];
  updateExpense: (expense: TExpense) => Promise<void>;
  fetchCollections: () => Promise<void>;
  getTodayCollection: () => TCollection;
  addToCollection: (data: TCollection) => Promise<void>;
  fetchAll: () => Promise<void>;
};

export const useExtraStore = create<State>((set, get) => ({
  expenses: [],
  collections: [],
  loading: false,
  error: null,

  fetchExpenses: async () => {
    set({ loading: true, error: null });
    try {
      const expenses = await window.context.getExpenses();
      set({ expenses, loading: false });
    } catch (err: any) {
      set({ error: err.message || "Failed to load expenses", loading: false });
    }
  },

  getTodayExpense: () => {
    return (
      get().expenses?.filter((expense) => expense.date === today()) || {
        date: today(),
        name: "",
        amount: 0
      }
    );
  },

  getExpenseForMonth: (month, year) => {
    return get().expenses?.filter(
      (expense) =>
        new Date(expense.date).getMonth() === month && new Date(expense.date).getFullYear() === year
    );
  },

  updateExpense: async (expense: TExpense) => {
    const res = await window.context.updateExpense(expense);
    if (res.success) {
      await get().fetchExpenses();
    }
  },

  fetchCollections: async () => {
    set({ loading: true, error: null });
    try {
      const collections = await window.context.getCollections();
      set({ collections, loading: false });
    } catch (err: any) {
      set({ error: err.message || "Failed to load collections", loading: false });
    }
  },

  getTodayCollection: () => {
    return (
      get().collections?.find((collection) => collection.date === today()) || {
        date: today(),
        amount: 0
      }
    );
  },

  addToCollection: async (data) => {
    set({ loading: true, error: null });
    try {
      const res = await window.context.addToCollection(data);
      if (res.success) {
        await get().fetchCollections();
      }
    } catch (err: any) {
      console.log(err);
      set({ error: err.message || "Failed to add collection", loading: false });
    }
  },

  fetchAll: async () => {
    await get().fetchExpenses();
    await get().fetchCollections();
    await useProductStore.getState().fetchProducts();
    await useCustomerStore.getState().fetchCustomers();
    await useSupplierStore.getState().fetchSuppliers();
    await useSaleStore.getState().fetchSales();
    await usePurchaseStore.getState().fetchPurchases();
  }
}));
