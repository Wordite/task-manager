import { createBrowserRouter } from 'react-router'
import { Container } from './Container'
import { Home } from '@/pages/Home'

const router = createBrowserRouter([
  {
    element: <Container />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
    ],
  },
])

export { router }
