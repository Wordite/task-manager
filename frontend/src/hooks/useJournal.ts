import { api } from '@/app/api'
import { useQuery } from '@tanstack/react-query'
import { useJournalStore } from '@/app/store/journal.store'
import type { JournalEntry } from '@/types'

const useJournal = () => {
  const filters = useJournalStore((state) => state.filters)

  const { data, isLoading, error } = useQuery<JournalEntry[]>({
    queryKey: ['journal', filters],
    queryFn: async () => {
      const params: Record<string, string> = { sort: filters.sort }
      if (filters.from) params.from = filters.from
      if (filters.to) params.to = filters.to
      if (filters.workTypeId) params.workTypeId = filters.workTypeId

      const { data } = await api.get('/api/journal', { params })
      return data
    },
  })

  return { entries: data ?? [], isLoading, error }
}

export { useJournal }
