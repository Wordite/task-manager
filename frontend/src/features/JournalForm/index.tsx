import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { toast } from 'sonner'
import { useJournalStore } from '@/app/store/journal.store'
import { useWorkTypes } from '@/hooks/useWorkTypes'
import { journalSchema, type JournalFormData } from '@/app/validation/journalSchema'
import { useSaveJournalEntry } from './model/useSaveJournalEntry'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const toDateInput = (value: string) => new Date(value).toISOString().slice(0, 10)

const JournalForm = () => {
  const { isFormOpen, editingEntry, closeForm } = useJournalStore()
  const { workTypes } = useWorkTypes()
  const { saveEntry, isPending } = useSaveJournalEntry(editingEntry?.id)

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
  } = useForm<JournalFormData>({
    resolver: yupResolver(journalSchema),
    defaultValues: {
      date: toDateInput(new Date().toISOString()),
      workTypeId: '',
      volume: undefined,
      unit: '',
      worker: '',
    },
  })

  useEffect(() => {
    if (!isFormOpen) return

    if (editingEntry) {
      reset({
        date: toDateInput(editingEntry.date),
        workTypeId: editingEntry.workTypeId,
        volume: editingEntry.volume,
        unit: editingEntry.unit,
        worker: editingEntry.worker,
      })
    } else {
      reset({
        date: toDateInput(new Date().toISOString()),
        workTypeId: '',
        volume: undefined,
        unit: '',
        worker: '',
      })
    }
  }, [isFormOpen, editingEntry, reset])

  const onWorkTypeChange = (workTypeId: string, onChange: (value: string) => void) => {
    onChange(workTypeId)
    const workType = workTypes.find((item) => item.id === workTypeId)
    if (workType) setValue('unit', workType.unit, { shouldValidate: true })
  }

  const onSubmit = (data: JournalFormData) => {
    saveEntry(data, {
      onSuccess: () => {
        toast.success(editingEntry ? 'Запись обновлена' : 'Запись добавлена')
        closeForm()
      },
      onError: (error: any) => {
        toast.error(error.response?.data?.message || 'Не удалось сохранить запись')
      },
    })
  }

  return (
    <Dialog open={isFormOpen} onOpenChange={(open) => !open && closeForm()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editingEntry ? 'Редактирование записи' : 'Новая запись'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
          <div className='flex flex-col gap-2'>
            <Label htmlFor='date'>Дата выполнения</Label>
            <Input id='date' type='date' {...register('date')} />
            {errors.date && <span className='text-xs text-destructive'>{errors.date.message}</span>}
          </div>

          <div className='flex flex-col gap-2'>
            <Label>Вид работ</Label>
            <Controller
              control={control}
              name='workTypeId'
              render={({ field }) => (
                <Select value={field.value} onValueChange={(value) => onWorkTypeChange(value, field.onChange)}>
                  <SelectTrigger className='w-full'>
                    <SelectValue placeholder='Выберите вид работ' />
                  </SelectTrigger>
                  <SelectContent>
                    {workTypes.map((workType) => (
                      <SelectItem key={workType.id} value={workType.id}>
                        {workType.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.workTypeId && (
              <span className='text-xs text-destructive'>{errors.workTypeId.message}</span>
            )}
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div className='flex flex-col gap-2'>
              <Label htmlFor='volume'>Объём</Label>
              <Input
                id='volume'
                type='number'
                step='0.01'
                placeholder='24'
                {...register('volume')}
              />
              {errors.volume && (
                <span className='text-xs text-destructive'>{errors.volume.message}</span>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <Label htmlFor='unit'>Ед. измерения</Label>
              <Input id='unit' placeholder='м³' {...register('unit')} />
              {errors.unit && <span className='text-xs text-destructive'>{errors.unit.message}</span>}
            </div>
          </div>

          <div className='flex flex-col gap-2'>
            <Label htmlFor='worker'>ФИО исполнителя</Label>
            <Input id='worker' placeholder='Иванов И.И.' {...register('worker')} />
            {errors.worker && <span className='text-xs text-destructive'>{errors.worker.message}</span>}
          </div>

          <DialogFooter>
            <Button type='button' variant='outline' onClick={closeForm}>
              Отмена
            </Button>
            <Button type='submit' disabled={isPending}>
              {isPending ? 'Сохранение...' : 'Сохранить'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export { JournalForm }
