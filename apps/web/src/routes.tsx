import { Navigate } from 'react-router'
import type { RouteObject } from 'react-router'
import LoginPage from './pages/LoginPage.tsx'

export const routes: RouteObject[] = [
  { path: '/login', element: <LoginPage /> },
  { path: '*', element: <Navigate to="/login" replace /> },
]
