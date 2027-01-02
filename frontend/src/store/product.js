import { create } from "zustand";

export const useProductStore = create((set) => ({
    // Shared product list used by the home page and product cards.
    products: [],
    setProducts: (products) => set({ products }),
    createProduct: async (newProduct) => {
        // Validate before sending a request so the user gets an immediate message.
        if(!newProduct.name || !newProduct.image || !newProduct.price) {
            return {success: false, message:"Please fill in all fields."}
        }
        try {
            // Send the new product to the backend as JSON.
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

            // Add the saved product to Zustand so the page updates without refetching.
            set((state) => ({ products: [...state.products, data.data] }));
            return { success: true, message: "Product created successfully" };
        } catch (error) {
            return {
                success: false,
                message: error instanceof Error ? error.message : "Unable to reach the server",
            };
        }
    },
    fetchProducts: async () => {
        // Load the current product list from the backend when the home page opens.
        const res = await fetch("/api/products");
        const data = await res.json();
        set({ products: data.data });
    },
    deleteProduct: async (pid) => {
        // Delete by id; only update local state after the backend confirms success.
        const res = await fetch(`/api/products/${pid}`, {
            method: "DELETE",
        });
        const data = await res.json();
        if (!data.success) return { success: false, message: data.message || "Failed to delete product" };

        // Remove the deleted item from the UI immediately, without needing a refresh.
        set(state => ({ products: state.products.filter(product => product._id !== pid) }));
        return { success: true, message: data.message };
    },
    updateProduct: async (pid, updatedProduct) => {
        const res = await fetch(`/api/products/${pid}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedProduct),
        });
        const data = await res.json();
        if (!data.success) return { success: false, message: data.message || "Failed to update product" };
        set(state => ({
            products: state.products.map(product => product._id === pid ? data.data : product)
        }));
        return { success: true, message: data.message };
    }
}));

