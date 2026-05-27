import { create } from 'zustand';

export interface Medicine {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  image: string;
  stock: number;
  country: string;
  discount: number;
  dosage: string;
  form: string;
  activeSubstance: string;
  description: string;
  instructions: string;
  contraindications: string[];
}

export interface CartItem extends Medicine {
  quantity: number;
}

interface MedicineStore {
  cart: CartItem[];
  favorites: Medicine[];
  theme: 'light' | 'dark';
  language: 'ru' | 'en' | 'uz';
  
  addToCart: (medicine: Medicine, quantity: number) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  addToFavorites: (medicine: Medicine) => void;
  removeFromFavorites: (id: string) => void;
  toggleTheme: () => void;
  setLanguage: (lang: 'ru' | 'en' | 'uz') => void;
}

export const useMedicineStore = create<MedicineStore>((set) => ({
  cart: [],
  favorites: [],
  theme: 'light',
  language: 'ru',
  
  addToCart: (medicine, quantity) =>
    set((state) => {
      const existingItem = state.cart.find((item) => item.id === medicine.id);
      if (existingItem) {
        return {
          cart: state.cart.map((item) =>
            item.id === medicine.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        };
      }
      return {
        cart: [...state.cart, { ...medicine, quantity }],
      };
    }),
  
  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),
  
  updateCartQuantity: (id, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      ),
    })),
  
  clearCart: () => set({ cart: [] }),
  
  addToFavorites: (medicine) =>
    set((state) => ({
      favorites: [...state.favorites, medicine],
    })),
  
  removeFromFavorites: (id) =>
    set((state) => ({
      favorites: state.favorites.filter((item) => item.id !== id),
    })),
  
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),
  
  setLanguage: (lang) => set({ language: lang }),
}));
