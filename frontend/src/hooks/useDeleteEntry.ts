import { api } from '@/app/api'
import { useMutation } from '@tanstack/react-query'
import { queryClient } from '@/main'

const useDeleteEntry = () => {
  const { mutate, isPending } = useMutation({
    mutationKey: ['DELETE_JOURNAL_ENTRY'],
    mutationFn: async (id: string) => {
      await api.delete(`/api/journal/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journal'] })
    },
  })

  return { deleteEntry: mutate, isPending }
}

export { useDeleteEntry }
