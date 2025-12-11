import { useToastStore } from "@/store";
import { TProduct } from "@shared/models";
import { create } from "zustand";

interface State {
  products: TProduct[];
  loading: boolean;
  error: string | null;
  selectedIds: string[];
  fetchProducts: () => Promise<void>;
  getProductDetails: (id: string) => TProduct | undefined;
  updateProduct: (product: TProduct) => Promise<void>;
  trashProduct: (id: string) => Promise<void>;
  restock: (data: { id: string; quantity: number; rate: number }) => Promise<void>;
}

export const useProductStore = create<State>((set, get) => ({
  loading: false,
  error: null,
  products: [],
  selectedIds: [],

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const products = await window.context.getProducts();
      set({ products, loading: false });
    } catch (err: any) {
      set({ error: err.message || "Failed to load products", loading: false });
    }
  },

  getProductDetails: (id) => {
    return get().products.find((product) => product.id === id);
  },


  updateProduct: async (product) => {
    set({ loading: true, error: null });
    try {
      const res = await window.context.updateProduct(product);
      if (res.success) {
        await get().fetchProducts();
        useToastStore.getState().toast("updateproduct", "product added", "success");
      } else {
        set({ error: "Failed to add product" });
      }
    } catch (err: any) {
      set({ error: err.message || "Failed to add product" });
    } finally {
      set({ loading: false });
    }
  },

  trashProduct: async (id) => {
    set({ loading: true, error: null });
    try {
      const res = await window.context.trashProduct(id);
      if (res.success) {
        await get().fetchProducts();
        useToastStore.getState().toast("deleteproduct", res.message, "success");
      }
    } catch (err: any) {
      set({ error: err.message || "Failed to delete product" });
    } finally {
      set({ loading: false });
    }
  },

  restock: async (data) => {
    try {
      const res = await window.context.restock(data);
      if (res.success) {
        await get().fetchProducts();
        useToastStore.getState().toast("stockcontrol", res.message, "success");
      } else {
        useToastStore.getState().toast("stockcontrol", res.message, "error");
      }
    } catch (err) {
      console.log(err);
    }
  }
}));
