import React from 'react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import AllVehicles from '../../components/AllVehicles';
import PageHeader from '../../components/common/PageHeader';

/**
 * All Vehicles page
 * Admin page for viewing all vehicles fetched from API
 */
const AllVehiclesPage = () => {
  return (
    <DashboardLayout role="admin" userName="Admin User" userEmail="admin@reviveride.com">
      <div className="space-y-6">
        <PageHeader
          title="All Vehicles"
          description="View all vehicles fetched from public API"
        />
        <AllVehicles />
      </div>
    </DashboardLayout>
  );
};

export default AllVehiclesPage;

