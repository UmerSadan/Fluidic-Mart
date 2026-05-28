import { create } from "zustand";

export const useProductStore = create((set) => ({
  products: [],

  // Fetch all products from the API
  fetchProducts: async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      if (data.success) {
        set({ products: data.data });
      }
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  },

  // Create a new product
  createProduct: async (productData) => {
    if (!productData.name || !productData.price || !productData.image) {
      return { success: false, message: "Please fill in all fields." };
    }
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });
      const data = await res.json();
      if (data.success) {
        set((state) => ({ products: [...state.products, data.data] }));
        return { success: true, message: "Product created!" };
      }
      return { success: false, message: data.message };
    } catch (err) {
      return { success: false, message: "Server error. Try again." };
    }
  },

  // Update an existing product by id
  updateProduct: async (id, updatedData) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      const data = await res.json();
      if (data.success) {
        set((state) => ({
          products: state.products.map((p) =>
            p._id === id ? data.data : p
          ),
        }));
        return { success: true, message: "Product updated!" };
      }
      return { success: false, message: data.message };
    } catch (err) {
      return { success: false, message: "Server error. Try again." };
    }
  },

  // Delete a product by id
  deleteProduct: async (id) => {
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.status || data.success) {
        set((state) => ({
          products: state.products.filter((p) => p._id !== id),
        }));
        return { success: true, message: "Product deleted." };
      }
      return { success: false, message: data.message };
    } catch (err) {
      return { success: false, message: "Server error. Try again." };
    }
  },
}));
