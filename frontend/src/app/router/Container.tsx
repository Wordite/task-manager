import { Outlet } from 'react-router-dom'
import { Header } from '@/widgets/Header'

const Container = () => {
  return (
    <div className='min-h-screen flex flex-col'>
      <Header />
      <main className='flex-1 w-full max-w-6xl mx-auto px-4 py-8 max-md:py-5'>
        <Outlet />
      </main>
    </div>
  )
}

export { Container }
