import { Building2 } from 'lucide-react'

const Header = () => {
  return (
    <header className='w-full bg-card border-b'>
      <div className='max-w-6xl mx-auto px-4 py-4 flex items-center gap-3'>
        <div className='flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary'>
          <Building2 className='w-5 h-5' />
        </div>
        <div>
          <h1 className='text-lg font-semibold leading-tight'>Журнал работ</h1>
          <p className='text-xs text-muted-foreground'>Учёт выполненных работ на объекте</p>
        </div>
      </div>
    </header>
  )
}

export { Header }
