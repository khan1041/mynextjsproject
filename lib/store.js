
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      products: [],
      totalQuantity: 0,
      totalPrice: 0,

      addToCart: (product) => {
        const currentProducts = get().products;
        const existingProduct = currentProducts.find((p) => p._id === product._id);

        if (existingProduct) {
          existingProduct.quantity += 1;
          set({
            products: [...currentProducts],
            totalQuantity: get().totalQuantity + 1,
            totalPrice: get().totalPrice + product.prices[0],
          });
        } else {
          set({
            products: [...currentProducts, { ...product, quantity: 1 }],
            totalQuantity: get().totalQuantity + 1,
            totalPrice: get().totalPrice + product.prices[0],
          });
        }
      },

      removeFromCart: (id) => {
        const product = get().products.find((p) => p._id === id);
        set({
          products: get().products.filter((p) => p._id !== id),
          totalQuantity: get().totalQuantity - product.quantity,
          totalPrice: get().totalPrice - product.prices[0] * product.quantity,
        });
      },

      resetCart: () => set({ products: [], totalQuantity: 0, totalPrice: 0 }),
    }),
    { name: 'cart-storage' } // Saves cart to LocalStorage automatically
  )
);