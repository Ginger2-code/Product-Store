import { create } from "zustand";

export const useProductStore = create((set) => ({
    products: [],
    setProducts: (products) => set({ products }),
    createProduct: async (newProduct) => {
        if(!newProduct.name || !newProduct.image || !newProduct.price) {
            return {success: false, message:"Please fill in all fields."}
        }
        try {
            const res = await fetch("/api/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newProduct),
            });
            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                return {
                    success: false,
                    message: data.message || `Request failed (${res.status})`,
                };
            }

            set((state) => ({ products: [...state.products, data.data] }));
            return { success: true, message: "Product created successfully" };
        } catch (error) {
            return {
                success: false,
                message: error instanceof Error ? error.message : "Unable to reach the server",
            };
        }
    }
}));

