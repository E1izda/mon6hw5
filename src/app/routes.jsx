import { createBrowserRouter } from 'react-router-dom'
import { Home } from '../pages/home'
import { Orders } from '../pages/orders'
import { Login } from '../pages/login'
import { Cart } from '../pages/cart'
import { Favorites } from '../pages/favorites'
import { Layout } from './layout'
import { Product } from '../pages/product'
import { Register } from '../pages/register'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

export const routes = createBrowserRouter([
  {
    element: (
        <QueryClientProvider client={queryClient}>
            <Layout />
        </QueryClientProvider>
    ),
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/orders',
        element: <Orders />,
      },
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/register',
        element: <Register />,
      },
      {
        path: '/cart',
        element: <Cart />,
      },
      {
        path: '/favorites',
        element: <Favorites />,
      },
      {
        path: '/product/:id',
        element: <Product />,
      }
    ],
  },
])


