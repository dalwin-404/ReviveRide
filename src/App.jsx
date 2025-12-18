import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { BrandProvider } from './contexts/BrandContext';
import LandingPage from './pages/LandingPage';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import CustomerDashboard from './pages/dashboards/CustomerDashboard';
import ProviderDashboard from './pages/dashboards/ProviderDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';
import BookService from './pages/BookService';
import Payment from './pages/Payment';
import TrackService from './pages/TrackService';
import ProviderProfile from './pages/ProviderProfile';
import UserManagement from './pages/admin/UserManagement';
import ServiceManagement from './pages/admin/ServiceManagement';
import BookingManagement from './pages/admin/BookingManagement';
import PaymentHistory from './pages/admin/PaymentHistory';
import AllVehiclesPage from './pages/admin/AllVehicles';
import AllCustomers from './pages/admin/AllCustomers';
import AllProviders from './pages/admin/AllProviders';
import AdminAnalytics from './pages/admin/Analytics';
import AdminSettings from './pages/admin/Settings';
import ProviderAnalytics from './pages/provider/Analytics';
import ProviderSettings from './pages/provider/Settings';
import CustomerAnalytics from './pages/customer/Analytics';
import CustomerSettings from './pages/customer/Settings';
import MyServices from './pages/customer/MyServices';
import MyVehicles from './pages/customer/MyVehicles';
import CustomerCalendar from './pages/customer/Calendar';
import ServiceHistory from './pages/customer/ServiceHistory';
import ProviderServiceRequests from './pages/provider/ServiceRequests';
import ProviderSchedule from './pages/provider/Schedule';
import ProviderCustomers from './pages/provider/Customers';
// Legacy routes (kept for backward compatibility)
import Dashboard from './pages/Dashboard';
import ServiceRequests from './pages/ServiceRequests';
import Vehicles from './pages/Vehicles';
import Customers from './pages/Customers';
import Calendar from './pages/Calendar';
import Settings from './pages/Settings';
import MainLayout from './components/Layout/MainLayout';

/**
 * Main App component with routing
 * Handles all application routes including public and protected routes
 */
function App() {
  return (
    <BrandProvider domain="reviveride.com">
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Dashboard Routes - Role-based */}
          <Route path="/dashboard/customer" element={<CustomerDashboard />} />
          <Route
            path="/dashboard/customer/book-service"
            element={<BookService />}
          />
          <Route path="/dashboard/customer/payment" element={<Payment />} />
          <Route
            path="/dashboard/customer/track-service/:id"
            element={<TrackService />}
          />
          <Route path="/dashboard/provider" element={<ProviderDashboard />} />
          <Route
            path="/dashboard/provider/profile"
            element={<ProviderProfile />}
          />
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/admin/users" element={<UserManagement />} />
          <Route
            path="/dashboard/admin/services"
            element={<ServiceManagement />}
          />
          <Route
            path="/dashboard/admin/vehicles"
            element={<AllVehiclesPage />}
          />
          <Route path="/dashboard/admin/customers" element={<AllCustomers />} />
          <Route path="/dashboard/admin/providers" element={<AllProviders />} />
          <Route
            path="/dashboard/admin/analytics"
            element={<AdminAnalytics />}
          />
          <Route path="/dashboard/admin/settings" element={<AdminSettings />} />
          <Route
            path="/dashboard/admin/bookings"
            element={<BookingManagement />}
          />
          <Route
            path="/dashboard/admin/payments"
            element={<PaymentHistory />}
          />

          {/* Provider Routes */}
          <Route
            path="/dashboard/provider/analytics"
            element={<ProviderAnalytics />}
          />
          <Route
            path="/dashboard/provider/settings"
            element={<ProviderSettings />}
          />

          {/* Customer Routes */}
          <Route path="/dashboard/customer/services" element={<MyServices />} />
          <Route path="/dashboard/customer/vehicles" element={<MyVehicles />} />
          <Route
            path="/dashboard/customer/calendar"
            element={<CustomerCalendar />}
          />
          <Route
            path="/dashboard/customer/history"
            element={<ServiceHistory />}
          />
          <Route
            path="/dashboard/customer/analytics"
            element={<CustomerAnalytics />}
          />
          <Route
            path="/dashboard/customer/settings"
            element={<CustomerSettings />}
          />

          {/* Provider Routes */}
          <Route
            path="/dashboard/provider/requests"
            element={<ProviderServiceRequests />}
          />
          <Route
            path="/dashboard/provider/schedule"
            element={<ProviderSchedule />}
          />
          <Route
            path="/dashboard/provider/customers"
            element={<ProviderCustomers />}
          />

          {/* Legacy Routes - Redirect to customer dashboard */}
          <Route
            path="/dashboard"
            element={<Navigate to="/dashboard/customer" replace />}
          />
          <Route
            path="/services"
            element={
              <MainLayout>
                <ServiceRequests />
              </MainLayout>
            }
          />
          <Route
            path="/vehicles"
            element={
              <MainLayout>
                <Vehicles />
              </MainLayout>
            }
          />
          <Route
            path="/customers"
            element={
              <MainLayout>
                <Customers />
              </MainLayout>
            }
          />
          <Route
            path="/calendar"
            element={
              <MainLayout>
                <Calendar />
              </MainLayout>
            }
          />
          <Route
            path="/settings"
            element={
              <MainLayout>
                <Settings />
              </MainLayout>
            }
          />

          {/* 404 Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </BrandProvider>
  );
}

export default App;
