import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import ReportDetailPage from '../pages/ReportDetailPage'
import CreateReportPage from '../pages/CreateReportPage'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import SightingPage from '../pages/SightingPage'
import AlertsPage from '../pages/AlertsPage'
import SearchPage from '../pages/SearchPage'
import NotFoundPage from '../pages/NotFoundPage'
import ProtectedRoute from '../components/ProtectedRoute'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/reports/:id" element={<ReportDetailPage />} />
      <Route
        path="/reports/new"
        element={
          <ProtectedRoute>
            <CreateReportPage />
          </ProtectedRoute>
        }
      />
      <Route path="/sightings/new" element={<SightingPage />} />
      <Route
        path="/alerts"
        element={
          <ProtectedRoute>
            <AlertsPage />
          </ProtectedRoute>
        }
      />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRoutes
