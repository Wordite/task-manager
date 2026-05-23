import * as yup from 'yup'

export const journalSchema = yup.object({
  date: yup.string().required('Укажите дату выполнения'),
  workTypeId: yup.string().required('Выберите вид работ'),
  volume: yup
    .number()
    .typeError('Введите число')
    .positive('Объём должен быть больше нуля')
    .required('Укажите объём'),
  unit: yup.string().trim().required('Укажите единицу измерения'),
  worker: yup
    .string()
    .trim()
    .min(3, 'Минимум 3 символа')
    .max(120, 'Не более 120 символов')
    .required('Укажите ФИО исполнителя'),
})

export type JournalFormData = yup.InferType<typeof journalSchema>
