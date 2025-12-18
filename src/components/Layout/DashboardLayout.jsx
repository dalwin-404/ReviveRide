import React, { useState } from 'react';
import DashboardSidebar from './DashboardSidebar';
import DashboardHeader from './DashboardHeader';

/**
 * DashboardLayout component
 * Reusable layout for Customer, Provider, and Admin dashboards
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Page content
 * @param {string} props.role - User role ('customer', 'provider', 'admin')
 * @param {string} props.userName - Optional user name for header
 * @param {string} props.userEmail - Optional user email for header
 */
const DashboardLayout = ({ 
  children, 
  role = 'customer',
  userName = 'User',
  userEmail = ''
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  
  const closeSidebar = () => {
    setSidebarOpen(false);
  };
  
  // Background classes based on role
  const backgroundClass = {
    customer: 'dashboard-bg-customer',
    provider: 'dashboard-bg-provider',
    admin: 'dashboard-bg-admin'
  }[role] || 'bg-gray-50';

  return (
    <div className={`min-h-screen ${backgroundClass}`}>
      <DashboardSidebar 
        isOpen={sidebarOpen} 
        onClose={closeSidebar}
        role={role}
      />
      <div className="lg:pl-64">
        <DashboardHeader 
          onMenuClick={toggleSidebar}
          role={role}
          userName={userName}
          userEmail={userEmail}
        />
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

