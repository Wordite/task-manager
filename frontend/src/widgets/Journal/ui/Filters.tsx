import { useJournalStore } from '@/app/store/journal.store'
import { useWorkTypes } from '@/hooks/useWorkTypes'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const Filters = () => {
  const { filters, setFilter, resetFilters } = useJournalStore()
  const { workTypes } = useWorkTypes()

  const hasActiveFilters = filters.from || filters.to || filters.workTypeId || filters.sort !== 'desc'

  return (
    <div className='flex flex-col sm:flex-row sm:flex-wrap sm:items-end gap-3 sm:gap-4'>
      <div className='flex flex-col gap-2 w-full sm:w-auto'>
        <Label htmlFor='from'>Дата с</Label>
        <Input
          id='from'
          type='date'
          className='w-full sm:w-40'
          value={filters.from}
          onChange={(e) => setFilter('from', e.target.value)}
        />
      </div>

      <div className='flex flex-col gap-2 w-full sm:w-auto'>
        <Label htmlFor='to'>Дата по</Label>
        <Input
          id='to'
          type='date'
          className='w-full sm:w-40'
          value={filters.to}
          onChange={(e) => setFilter('to', e.target.value)}
        />
      </div>

      <div className='flex flex-col gap-2 w-full sm:w-auto'>
        <Label>Вид работ</Label>
        <Select
          value={filters.workTypeId || 'all'}
          onValueChange={(value) => setFilter('workTypeId', value === 'all' ? '' : value)}
        >
          <SelectTrigger className='w-full sm:w-52'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='all'>Все виды работ</SelectItem>
            {workTypes.map((workType) => (
              <SelectItem key={workType.id} value={workType.id}>
                {workType.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className='flex flex-col gap-2 w-full sm:w-auto'>
        <Label>Сортировка по дате</Label>
        <Select value={filters.sort} onValueChange={(value) => setFilter('sort', value as 'asc' | 'desc')}>
          <SelectTrigger className='w-full sm:w-44'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='desc'>Сначала новые</SelectItem>
            <SelectItem value='asc'>Сначала старые</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters && (
        <Button variant='ghost' className='w-full sm:w-auto' onClick={resetFilters}>
          Сбросить
        </Button>
      )}
    </div>
  )
}

export { Filters }
