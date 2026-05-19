import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, Product } from '@/types'
import toast from 'react-hot-toast'

interface CartState {
  items: CartItem[]
  isOpen: boolean

  addItem: (product: Product, quantity?: number) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void

  total: () => number
  itemCount: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, quantity = 1) => {
        const { items } = get()
        const existing = items.find(i => i.product.id === product.id)
        if (existing) {
          set({ items: items.map(i =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + quantity }
              : i
          )})
          toast.success('Miqdor yangilandi')
        } else {
          set({ items: [...items, { id: `${product.id}-${Date.now()}`, product, quantity }] })
          toast.success('Savatga qo\'shildi!')
        }
      },

      removeItem: (itemId) => {
        set({ items: get().items.filter(i => i.id !== itemId) })
        toast.success('O\'chirildi')
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity < 1) return get().removeItem(itemId)
        set({ items: get().items.map(i => i.id === itemId ? { ...i, quantity } : i) })
      },

      clearCart: () => set({ items: [] }),

      toggleCart: () => set(s => ({ isOpen: !s.isOpen })),

      total: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'hobi-cart' }
  )
)
