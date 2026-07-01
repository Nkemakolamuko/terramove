import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import HomePage from '@/pages/HomePage'
import AboutPage from '@/pages/AboutPage'
import ServicesPage from '@/pages/ServicesPage'
import ExperiencesPage from '@/pages/ExperiencesPage'
import PricingPage from '@/pages/PricingPage'
import ContactPage from '@/pages/ContactPage'
import NotFoundPage from '@/pages/NotFoundPage'

// ─── Future Admin Routes (stub) ───────────────────────────────────────────
// When you're ready to add the admin dashboard:
// 1. Uncomment these imports
// 2. Add the /admin routes below
// 3. Create the AdminLayout with auth guard
//
// import { AdminLayout } from '@/components/layout/AdminLayout'
// import AdminDashboardPage from '@/pages/admin/DashboardPage'
// import AdminBookingsPage from '@/pages/admin/BookingsPage'
// import AdminExperiencesPage from '@/pages/admin/ExperiencesPage'
// import AdminLoginPage from '@/pages/admin/LoginPage'
//
// Admin routes example:
// <Route path="/admin" element={<AdminLayout />}>
//   <Route index element={<AdminDashboardPage />} />
//   <Route path="bookings" element={<AdminBookingsPage />} />
//   <Route path="experiences" element={<AdminExperiencesPage />} />
// </Route>
// <Route path="/admin/login" element={<AdminLoginPage />} />

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public site */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
