import { Plus } from 'lucide-react'
import { useJournalStore } from '@/app/store/journal.store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { JournalForm } from '@/features/JournalForm'
import { Filters } from './ui/Filters'
import { EntriesTable } from './ui/EntriesTable'

const Journal = () => {
  const openCreate = useJournalStore((state) => state.openCreate)

  return (
    <section className='flex flex-col gap-5'>
      <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4'>
        <h2 className='text-xl font-semibold'>Записи журнала</h2>
        <Button className='w-full sm:w-auto' onClick={openCreate}>
          <Plus className='w-4 h-4' />
          Добавить запись
        </Button>
      </div>

      <Card>
        <CardContent className='flex flex-col gap-5'>
          <Filters />
          <EntriesTable />
        </CardContent>
      </Card>

      <JournalForm />
    </section>
  )
}

export { Journal }
