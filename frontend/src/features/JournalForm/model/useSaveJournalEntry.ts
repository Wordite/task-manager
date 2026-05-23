import { api } from '@/app/api'
import { useMutation } from '@tanstack/react-query'
import { queryClient } from '@/main'
import type { JournalFormData } from '@/app/validation/journalSchema'
import type { JournalEntry } from '@/types'

const useSaveJournalEntry = (id?: string) => {
  const { mutate, isPending } = useMutation({
    mutationKey: ['SAVE_JOURNAL_ENTRY', id],
    mutationFn: async (data: JournalFormData) => {
      if (id) {
        const response = await api.put<JournalEntry>(`/api/journal/${id}`, data)
        return response.data
      }
      const response = await api.post<JournalEntry>('/api/journal', data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journal'] })
    },
  })

  return { saveEntry: mutate, isPending }
}

export { useSaveJournalEntry }
