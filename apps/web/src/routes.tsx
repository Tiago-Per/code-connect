import { Navigate } from 'react-router'
import type { RouteObject } from 'react-router'
import LoginPage from './pages/LoginPage.tsx'
import SignUpPage from './pages/SignUpPage.tsx'

export const routes: RouteObject[] = [
  { path: '/login', element: <LoginPage /> },
  { path: '/cadastro', element: <SignUpPage /> },
  { path: '*', element: <Navigate to="/login" replace /> },
]
