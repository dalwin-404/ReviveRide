import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Wrench,
  Car,
  Users,
  Calendar,
  Settings,
  FileText,
  TrendingUp,
  Shield,
  Menu,
  X,
  LogOut,
  Home,
} from 'lucide-react';

/**
 * Dashboard Sidebar component
 * Role-based navigation sidebar for dashboards
 * 
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Sidebar open state
 * @param {Function} props.onClose - Close handler for mobile
 * @param {string} props.role - User role ('customer', 'provider', 'admin')
 */
const DashboardSidebar = ({ isOpen, onClose, role = 'customer' }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Role-based navigation items
  const getNavItems = () => {
    const baseItems = {
      customer: [
        { path: '/dashboard/customer', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/dashboard/customer/services', label: 'My Services', icon: Wrench },
        { path: '/dashboard/customer/vehicles', label: 'My Vehicles', icon: Car },
        { path: '/dashboard/customer/calendar', label: 'Calendar', icon: Calendar },
        { path: '/dashboard/customer/history', label: 'Service History', icon: FileText },
        { path: '/dashboard/customer/analytics', label: 'Analytics', icon: TrendingUp },
        { path: '/dashboard/customer/settings', label: 'Settings', icon: Settings },
      ],
      provider: [
        { path: '/dashboard/provider', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/dashboard/provider/requests', label: 'Service Requests', icon: Wrench },
        { path: '/dashboard/provider/schedule', label: 'Schedule', icon: Calendar },
        { path: '/dashboard/provider/customers', label: 'Customers', icon: Users },
        { path: '/dashboard/provider/analytics', label: 'Analytics', icon: TrendingUp },
        { path: '/dashboard/provider/settings', label: 'Settings', icon: Settings },
      ],
      admin: [
        { path: '/dashboard/admin', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/dashboard/admin/services', label: 'All Services', icon: Wrench },
        { path: '/dashboard/admin/vehicles', label: 'All Vehicles', icon: Car },
        { path: '/dashboard/admin/customers', label: 'All Customers', icon: Users },
        { path: '/dashboard/admin/providers', label: 'Providers', icon: Shield },
        { path: '/dashboard/admin/analytics', label: 'Analytics', icon: TrendingUp },
        { path: '/dashboard/admin/settings', label: 'Settings', icon: Settings },
      ],
    };
    
    return baseItems[role] || baseItems.customer;
  };
  
  const navItems = getNavItems();
  
  // Check if route is active
  const isActive = (path) => {
    if (path === `/dashboard/${role}`) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };
  
  // Handle logout
  const handleLogout = () => {
    // In a real app, this would clear auth state and redirect
    navigate('/');
  };
  
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity duration-300"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="navigation"
        aria-label={`${role} dashboard navigation`}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <Link 
            to="/"
            className="flex items-center gap-2 transition-transform duration-200 hover:scale-105 focus:outline-none rounded-lg p-1"
            onClick={onClose}
            aria-label="ReviveRide home"
          >
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Car className="text-white" size={20} aria-hidden="true" />
            </div>
            <span className="text-xl font-bold text-gray-900">ReviveRide</span>
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden p-1 text-gray-500 hover:text-gray-700 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Close sidebar"
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Role Badge */}
        <div className="px-6 py-3 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className={`px-2 py-1 rounded-md text-xs font-medium ${
              role === 'admin' 
                ? 'bg-red-100 text-red-700' 
                : role === 'provider'
                ? 'bg-blue-100 text-blue-700'
                : 'bg-green-100 text-green-700'
            }`}>
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </div>
            <span className="text-xs text-gray-500">Dashboard</span>
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="p-4 flex-1 overflow-y-auto custom-scrollbar">
          <ul className="space-y-1" role="list">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      active
                        ? 'bg-primary-50 text-primary-700 font-medium shadow-sm'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <Icon 
                      size={20} 
                      className={active ? 'text-primary-600' : 'text-gray-500'} 
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        
        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-200 space-y-2">
          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors text-sm"
            aria-label="Go to home page"
          >
            <Home size={18} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors text-sm"
            aria-label="Logout"
          >
            <LogOut size={18} aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;

