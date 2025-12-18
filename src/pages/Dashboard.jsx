import React from 'react';
import {
  Wrench,
  Clock,
  CheckCircle,
  DollarSign,
  Users,
  Car,
  TrendingUp,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import Card, { CardHeader, CardBody } from '../components/Card';
import { dashboardStats, serviceRequests } from '../data/mockData';
import { formatCurrency } from '../utils/helpers';
import Badge from '../components/Badge';

/**
 * Dashboard page - Overview of service management metrics
 */
const Dashboard = () => {
  // Get recent service requests
  const recentRequests = serviceRequests
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Requests"
          value={dashboardStats.totalRequests}
          icon={Wrench}
          color="primary"
          trend="up"
          trendValue="12% from last month"
        />
        <StatCard
          title="Pending"
          value={dashboardStats.pendingRequests}
          icon={Clock}
          color="warning"
        />
        <StatCard
          title="Completed"
          value={dashboardStats.completedRequests}
          icon={CheckCircle}
          color="success"
          trend="up"
          trendValue="8% from last month"
        />
        <StatCard
          title="Monthly Revenue"
          value={formatCurrency(dashboardStats.monthlyRevenue)}
          icon={DollarSign}
          color="success"
          trend="up"
          trendValue="15% from last month"
        />
      </div>
      
      {/* Secondary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Total Customers"
          value={dashboardStats.totalCustomers}
          icon={Users}
          color="primary"
        />
        <StatCard
          title="Total Vehicles"
          value={dashboardStats.totalVehicles}
          icon={Car}
          color="primary"
        />
        <StatCard
          title="In Progress"
          value={dashboardStats.inProgressRequests}
          icon={TrendingUp}
          color="warning"
        />
      </div>
      
      {/* Recent Service Requests */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-gray-900">Recent Service Requests</h2>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Customer</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Vehicle</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Service</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Date</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Cost</th>
                </tr>
              </thead>
              <tbody>
                {recentRequests.map((request) => (
                  <tr key={request.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">{request.id}</td>
                    <td className="py-3 px-4 text-sm text-gray-700">{request.customerName}</td>
                    <td className="py-3 px-4 text-sm text-gray-700">{request.vehicleModel}</td>
                    <td className="py-3 px-4 text-sm text-gray-700">{request.serviceType}</td>
                    <td className="py-3 px-4">
                      <Badge variant="status" type={request.status} />
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-700">
                      {request.scheduledDate} {request.scheduledTime}
                    </td>
                    <td className="py-3 px-4 text-sm font-medium text-gray-900 text-right">
                      {formatCurrency(request.estimatedCost)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
      
      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card hover>
          <CardBody>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700">
                + Create New Service Request
              </button>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700">
                + Add New Vehicle
              </button>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700">
                + Register New Customer
              </button>
            </div>
          </CardBody>
        </Card>
        
        <Card hover>
          <CardBody>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Today's Schedule</h3>
            <div className="space-y-3">
              {serviceRequests
                .filter(r => r.scheduledDate === '2024-01-14')
                .map((request) => (
                  <div key={request.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{request.serviceType}</p>
                      <p className="text-xs text-gray-600">{request.customerName} - {request.scheduledTime}</p>
                    </div>
                    <Badge variant="status" type={request.status} />
                  </div>
                ))}
              {serviceRequests.filter(r => r.scheduledDate === '2024-01-14').length === 0 && (
                <p className="text-sm text-gray-500">No appointments scheduled for today</p>
              )}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

