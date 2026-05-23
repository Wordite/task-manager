import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { useJournal } from '@/hooks/useJournal'
import { useJournalStore } from '@/app/store/journal.store'
import { useDeleteEntry } from '@/hooks/useDeleteEntry'
import type { JournalEntry } from '@/types'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })

const EntriesTable = () => {
  const { entries, isLoading } = useJournal()
  const { openEdit } = useJournalStore()
  const { deleteEntry, isPending } = useDeleteEntry()
  const [toDelete, setToDelete] = useState<JournalEntry | null>(null)

  const confirmDelete = () => {
    if (!toDelete) return
    deleteEntry(toDelete.id, {
      onSuccess: () => {
        toast.success('Запись удалена')
        setToDelete(null)
      },
      onError: () => toast.error('Не удалось удалить запись'),
    })
  }

  if (isLoading) {
    return <div className='py-16 text-center text-muted-foreground'>Загрузка...</div>
  }

  if (entries.length === 0) {
    return (
      <div className='py-16 text-center text-muted-foreground'>
        Записей нет. Добавьте первую запись о выполненных работах.
      </div>
    )
  }

  return (
    <>
      <div className='hidden md:block overflow-x-auto'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Дата</TableHead>
              <TableHead>Вид работ</TableHead>
              <TableHead>Объём</TableHead>
              <TableHead>Исполнитель</TableHead>
              <TableHead className='text-right'>Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {entries.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell className='whitespace-nowrap'>{formatDate(entry.date)}</TableCell>
                <TableCell className='font-medium'>{entry.workType.name}</TableCell>
                <TableCell>
                  {entry.volume} {entry.unit}
                </TableCell>
                <TableCell>{entry.worker}</TableCell>
                <TableCell>
                  <div className='flex items-center justify-end gap-1'>
                    <Button variant='ghost' size='icon' onClick={() => openEdit(entry)}>
                      <Pencil className='w-4 h-4' />
                    </Button>
                    <Button variant='ghost' size='icon' onClick={() => setToDelete(entry)}>
                      <Trash2 className='w-4 h-4 text-destructive' />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className='flex flex-col gap-3 md:hidden'>
        {entries.map((entry) => (
          <div key={entry.id} className='rounded-lg border p-4 flex flex-col gap-3'>
            <div className='flex items-start justify-between gap-3'>
              <div className='flex flex-col gap-0.5'>
                <span className='font-medium'>{entry.workType.name}</span>
                <span className='text-sm text-muted-foreground'>{formatDate(entry.date)}</span>
              </div>
              <div className='flex items-center gap-1 shrink-0'>
                <Button variant='ghost' size='icon' onClick={() => openEdit(entry)}>
                  <Pencil className='w-4 h-4' />
                </Button>
                <Button variant='ghost' size='icon' onClick={() => setToDelete(entry)}>
                  <Trash2 className='w-4 h-4 text-destructive' />
                </Button>
              </div>
            </div>
            <div className='flex flex-wrap gap-x-6 gap-y-1 text-sm'>
              <div className='flex flex-col'>
                <span className='text-muted-foreground'>Объём</span>
                <span>
                  {entry.volume} {entry.unit}
                </span>
              </div>
              <div className='flex flex-col'>
                <span className='text-muted-foreground'>Исполнитель</span>
                <span>{entry.worker}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!toDelete} onOpenChange={(open) => !open && setToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Удалить запись?</DialogTitle>
            <DialogDescription>
              Запись «{toDelete?.workType.name}» от {toDelete && formatDate(toDelete.date)} будет удалена
              без возможности восстановления.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant='outline' onClick={() => setToDelete(null)}>
              Отмена
            </Button>
            <Button variant='destructive' onClick={confirmDelete} disabled={isPending}>
              {isPending ? 'Удаление...' : 'Удалить'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export { EntriesTable }
