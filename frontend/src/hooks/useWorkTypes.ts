import { api } from '@/app/api'
import { useQuery } from '@tanstack/react-query'
import type { WorkType } from '@/types'

const useWorkTypes = () => {
  const { data, isLoading, error } = useQuery<WorkType[]>({
    queryKey: ['work-types'],
    queryFn: async () => {
      const { data } = await api.get('/api/work-types')
      return data
    },
  })

  return { workTypes: data ?? [], isLoading, error }
}

export { useWorkTypes }
