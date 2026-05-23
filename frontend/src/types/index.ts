interface WorkType {
  id: string
  name: string
  unit: string
  order: number
  createdAt: string
}

interface JournalEntry {
  id: string
  date: string
  workTypeId: string
  volume: number
  unit: string
  worker: string
  createdAt: string
  updatedAt: string
  workType: {
    id: string
    name: string
    unit: string
  }
}

export type { WorkType, JournalEntry }
