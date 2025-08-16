import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout'
import HomePage from '@/pages/HomePage'
import CompaniesPage from '@/pages/CompaniesPage'
import CalendarPage from '@/pages/CalendarPage'
import TasksPage from '@/pages/TasksPage'
import ESPage from '@/pages/ESPage'
import LoginPage from '@/pages/LoginPage'
import RegisterPage from '@/pages/RegisterPage'

function App() {
  return (
    <Routes>
      {/* 認証不要ページ */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
      {/* 認証必要ページ */}
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="companies" element={<CompaniesPage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="es" element={<ESPage />} />
      </Route>
    </Routes>
  )
}

export default App