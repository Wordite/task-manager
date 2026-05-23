import { create } from 'zustand'
import type { JournalEntry } from '@/types'

interface JournalFilters {
  sort: 'asc' | 'desc'
  from: string
  to: string
  workTypeId: string
}

interface IJournalStore {
  filters: JournalFilters
  isFormOpen: boolean
  editingEntry: JournalEntry | null

  setFilter: <K extends keyof JournalFilters>(key: K, value: JournalFilters[K]) => void
  resetFilters: () => void

  openCreate: () => void
  openEdit: (entry: JournalEntry) => void
  closeForm: () => void
}

const initialFilters: JournalFilters = {
  sort: 'desc',
  from: '',
  to: '',
  workTypeId: '',
}

const useJournalStore = create<IJournalStore>((set) => ({
  filters: initialFilters,
  isFormOpen: false,
  editingEntry: null,

  setFilter: (key, value) => set((state) => ({ filters: { ...state.filters, [key]: value } })),
  resetFilters: () => set({ filters: initialFilters }),

  openCreate: () => set({ isFormOpen: true, editingEntry: null }),
  openEdit: (entry) => set({ isFormOpen: true, editingEntry: entry }),
  closeForm: () => set({ isFormOpen: false, editingEntry: null }),
}))

export { useJournalStore }
