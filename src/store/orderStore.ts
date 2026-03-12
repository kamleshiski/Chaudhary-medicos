import { create } from "zustand";
import type { Medicine } from "@/data/medicines";

export interface OrderItem {
  medicine: Medicine;
  quantity: number;
}

interface OrderStore {
  items: OrderItem[];
  addItem: (medicine: Medicine) => void;
  removeItem: (medicineId: string) => void;
  updateQuantity: (medicineId: string, quantity: number) => void;
  clearItems: () => void;
  totalItems: () => number;
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  items: [],
  addItem: (medicine) => {
    const existing = get().items.find((i) => i.medicine.id === medicine.id);
    if (existing) {
      set({
        items: get().items.map((i) =>
          i.medicine.id === medicine.id ? { ...i, quantity: i.quantity + 1 } : i
        ),
      });
    } else {
      set({ items: [...get().items, { medicine, quantity: 1 }] });
    }
  },
  removeItem: (medicineId) => {
    set({ items: get().items.filter((i) => i.medicine.id !== medicineId) });
  },
  updateQuantity: (medicineId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(medicineId);
      return;
    }
    set({
      items: get().items.map((i) =>
        i.medicine.id === medicineId ? { ...i, quantity } : i
      ),
    });
  },
  clearItems: () => set({ items: [] }),
  totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
}));
