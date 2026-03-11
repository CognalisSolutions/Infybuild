'use client'
import { create } from 'zustand'

interface QuoteCartItem {
  fileId: string
  fileName: string
  originalName: string
  process: string
  material: string
  finish: string
  quantity: number
  unitPrice: number
  totalPrice: number
  leadTimeDays: number
  specs?: string
}

interface AppState {
  user: { id: string; name: string; email: string; role: string; company?: string } | null
  token: string | null
  isAuthenticated: boolean
  quoteItems: QuoteCartItem[]
  notifications: { id: string; message: string; type: 'success' | 'error' | 'info' }[]

  setUser: (user: AppState['user'], token: string) => void
  logout: () => void
  loadAuth: () => void

  addToQuote: (item: QuoteCartItem) => void
  updateQuoteItem: (fileId: string, updates: Partial<QuoteCartItem>) => void
  removeFromQuote: (fileId: string) => void
  clearQuote: () => void

  addNotification: (message: string, type: 'success' | 'error' | 'info') => void
  removeNotification: (id: string) => void
}

export const useStore = create<AppState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  quoteItems: [],
  notifications: [],

  setUser: (user, token) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('infybuild_token', token)
      localStorage.setItem('infybuild_user', JSON.stringify(user))
    }
    set({ user, token, isAuthenticated: true })
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('infybuild_token')
      localStorage.removeItem('infybuild_user')
    }
    set({ user: null, token: null, isAuthenticated: false, quoteItems: [] })
  },

  loadAuth: () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('infybuild_token')
      const userStr = localStorage.getItem('infybuild_user')
      if (token && userStr) {
        try {
          const user = JSON.parse(userStr)
          set({ user, token, isAuthenticated: true })
        } catch {
          set({ user: null, token: null, isAuthenticated: false })
        }
      }
    }
  },

  addToQuote: (item) => {
    set((state) => ({ quoteItems: [...state.quoteItems, item] }))
  },

  updateQuoteItem: (fileId, updates) => {
    set((state) => ({
      quoteItems: state.quoteItems.map((item) =>
        item.fileId === fileId ? { ...item, ...updates } : item
      ),
    }))
  },

  removeFromQuote: (fileId) => {
    set((state) => ({
      quoteItems: state.quoteItems.filter((item) => item.fileId !== fileId),
    }))
  },

  clearQuote: () => set({ quoteItems: [] }),

  addNotification: (message, type) => {
    const id = Date.now().toString()
    set((state) => ({
      notifications: [...state.notifications, { id, message, type }],
    }))
    setTimeout(() => get().removeNotification(id), 5000)
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }))
  },
}))
