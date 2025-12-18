import React, { useState } from 'react';
import {
  Users,
  Car,
  Wrench,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Settings,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  UserPlus,
  Activity,
  BarChart3,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import StatCard from '../../components/StatCard';
import Card, { CardHeader, CardBody } from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import AllVehicles from '../../components/AllVehicles';
import { formatCurrency, formatDate, formatDateTime } from '../../utils/helpers';

/**
 * Admin Dashboard page
 * Comprehensive overview for system administrators with KPIs, user stats, revenue, and bookings
 */
const AdminDashboard = () => {
  const [timeRange, setTimeRange] = useState('month'); // month, week, year

  // KPIs Data
  const kpis = {
    totalUsers: 1250,
    totalVehicles: 3200,
    totalServices: 8500,
    monthlyRevenue: 125000.00,
    activeProviders: 45,
    activeCustomers: 1180,
    pendingBookings: 23,
    completedToday: 47,
    systemHealth: '99.9%',
    averageRating: 4.7,
    completionRate: 94.5,
    responseTime: '2.3 min',
  };

  // User Statistics
  const userStats = {
    total: 1250,
    customers: 1180,
    providers: 45,
    admins: 25,
    newThisMonth: 145,
    activeUsers: 892,
    inactiveUsers: 358,
    growth: {
      customers: 12.5,
      providers: 8.3,
      total: 11.2,
    },
    byStatus: {
      active: 892,
      inactive: 358,
    },
  };

  // Revenue Overview
  const revenueData = {
    today: 3420.50,
    thisWeek: 24500.00,
    thisMonth: 125000.00,
    lastMonth: 108500.00,
    thisYear: 1450000.00,
    growth: 15.2,
    breakdown: {
      services: 112500.00,
      subscriptions: 8500.00,
      fees: 4000.00,
    },
    monthlyTrend: [
      { month: 'Jan', revenue: 98000 },
      { month: 'Feb', revenue: 105000 },
      { month: 'Mar', revenue: 112000 },
      { month: 'Apr', revenue: 108500 },
      { month: 'May', revenue: 125000 },
    ],
  };

  // Recent Bookings
  const recentBookings = [
    {
      id: 'SR001',
      customer: 'John Smith',
      provider: 'AutoCare Pro',
      service: 'Oil Change & Tire Rotation',
      vehicle: 'Toyota Camry 2020',
      date: '2024-01-21',
      time: '10:00 AM',
      status: 'completed',
      amount: 89.99,
      completedAt: '2024-01-21T10:45:00Z',
    },
    {
      id: 'SR002',
      customer: 'Sarah Johnson',
      provider: 'QuickFix Auto',
      service: 'Brake Inspection',
      vehicle: 'Honda Civic 2019',
      date: '2024-01-21',
      time: '2:00 PM',
      status: 'in-progress',
      amount: 150.00,
    },
    {
      id: 'SR003',
      customer: 'Michael Brown',
      provider: 'Elite Auto Service',
      service: 'Battery Replacement',
      vehicle: 'Ford F-150 2021',
      date: '2024-01-21',
      time: '9:00 AM',
      status: 'completed',
      amount: 199.99,
      completedAt: '2024-01-21T09:35:00Z',
    },
    {
      id: 'SR004',
      customer: 'Emily Davis',
      provider: 'AutoCare Pro',
      service: 'Full Service & Inspection',
      vehicle: 'BMW 3 Series 2020',
      date: '2024-01-21',
      time: '11:00 AM',
      status: 'completed',
      amount: 299.99,
      completedAt: '2024-01-21T12:30:00Z',
    },
    {
      id: 'SR005',
      customer: 'David Wilson',
      provider: 'QuickFix Auto',
      service: 'AC System Repair',
      vehicle: 'Mercedes-Benz C-Class 2019',
      date: '2024-01-21',
      time: '3:00 PM',
      status: 'pending',
      amount: 450.00,
    },
    {
      id: 'SR006',
      customer: 'Lisa Anderson',
      provider: 'Elite Auto Service',
      service: 'Tire Replacement',
      vehicle: 'Audi A4 2020',
      date: '2024-01-20',
      time: '4:00 PM',
      status: 'completed',
      amount: 320.00,
      completedAt: '2024-01-20T16:45:00Z',
    },
  ];

  // Calculate revenue growth percentage
  const revenueGrowth = ((revenueData.thisMonth - revenueData.lastMonth) / revenueData.lastMonth) * 100;

  // Get status badge type
  const getStatusType = (status) => {
    const statusMap = {
      completed: 'completed',
      'in-progress': 'in-progress',
      pending: 'pending',
      cancelled: 'cancelled',
    };
    return statusMap[status] || 'pending';
  };

  return (
    <DashboardLayout role="admin" userName="Admin User" userEmail="admin@reviveride.com">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">System overview and management</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>
        </div>

        {/* KPIs Section */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Performance Indicators</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Total Users"
              value={kpis.totalUsers.toLocaleString()}
              icon={Users}
              color="primary"
              trend="up"
              trendValue="12% this month"
            />
            <StatCard
              title="Total Services"
              value={kpis.totalServices.toLocaleString()}
              icon={Wrench}
              color="primary"
              trend="up"
              trendValue="15% this month"
            />
            <StatCard
              title="Monthly Revenue"
              value={formatCurrency(kpis.monthlyRevenue)}
              icon={DollarSign}
              color="success"
              trend="up"
              trendValue={`${revenueGrowth.toFixed(1)}% growth`}
            />
            <StatCard
              title="Active Providers"
              value={kpis.activeProviders}
              icon={Users}
              color="primary"
            />
            <StatCard
              title="Active Customers"
              value={kpis.activeCustomers.toLocaleString()}
              icon={Users}
              color="primary"
            />
            <StatCard
              title="Pending Bookings"
              value={kpis.pendingBookings}
              icon={Clock}
              color="warning"
            />
            <StatCard
              title="Completed Today"
              value={kpis.completedToday}
              icon={CheckCircle}
              color="success"
            />
            <StatCard
              title="System Health"
              value={kpis.systemHealth}
              icon={Settings}
              color="success"
            />
            <StatCard
              title="Avg Rating"
              value={kpis.averageRating}
              icon={TrendingUp}
              color="success"
            />
            <StatCard
              title="Completion Rate"
              value={`${kpis.completionRate}%`}
              icon={CheckCircle}
              color="success"
            />
            <StatCard
              title="Avg Response Time"
              value={kpis.responseTime}
              icon={Clock}
              color="primary"
            />
            <StatCard
              title="Total Vehicles"
              value={kpis.totalVehicles.toLocaleString()}
              icon={Car}
              color="primary"
              trend="up"
              trendValue="8% this month"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Statistics */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Users className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">User Statistics</h2>
                    <p className="text-sm text-gray-600">User breakdown and growth</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-6">
                {/* Total Users */}
                <div className="text-center p-6 bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg border border-primary-200">
                  <p className="text-sm text-gray-600 mb-1">Total Users</p>
                  <p className="text-4xl font-bold text-primary-600">{userStats.total.toLocaleString()}</p>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <TrendingUp className="text-success-600" size={16} />
                    <span className="text-sm text-success-600 font-medium">
                      +{userStats.growth.total}% this month
                    </span>
                  </div>
                </div>

                {/* User Breakdown */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Customers</span>
                      <Users className="text-blue-600" size={18} />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{userStats.customers.toLocaleString()}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <ArrowUpRight className="text-success-600" size={14} />
                      <span className="text-xs text-success-600">+{userStats.growth.customers}%</span>
                    </div>
                    <div className="mt-2 w-full bg-blue-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${(userStats.customers / userStats.total) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Providers</span>
                      <Wrench className="text-green-600" size={18} />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{userStats.providers}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <ArrowUpRight className="text-success-600" size={14} />
                      <span className="text-xs text-success-600">+{userStats.growth.providers}%</span>
                    </div>
                    <div className="mt-2 w-full bg-green-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${(userStats.providers / userStats.total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* User Status */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900 text-sm">User Status</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-success-500 rounded-full" />
                        <span className="text-sm text-gray-700">Active Users</span>
                      </div>
                      <span className="font-semibold text-gray-900">{userStats.activeUsers.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full" />
                        <span className="text-sm text-gray-700">Inactive Users</span>
                      </div>
                      <span className="font-semibold text-gray-900">{userStats.inactiveUsers.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* New Users This Month */}
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">New Users This Month</p>
                      <p className="text-2xl font-bold text-gray-900">{userStats.newThisMonth}</p>
                    </div>
                    <UserPlus className="text-yellow-600" size={32} />
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Revenue Overview */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-success-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="text-success-600" size={24} />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Revenue Overview</h2>
                    <p className="text-sm text-gray-600">Financial performance and trends</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-6">
                {/* Main Revenue */}
                <div className="text-center p-6 bg-gradient-to-br from-success-50 to-success-100 rounded-lg border border-success-200">
                  <p className="text-sm text-gray-600 mb-1">Monthly Revenue</p>
                  <p className="text-4xl font-bold text-success-600">
                    {formatCurrency(revenueData.thisMonth)}
                  </p>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    {revenueGrowth > 0 ? (
                      <>
                        <TrendingUp className="text-success-600" size={16} />
                        <span className="text-sm text-success-600 font-medium">
                          +{revenueGrowth.toFixed(1)}% vs last month
                        </span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="text-red-600" size={16} />
                        <span className="text-sm text-red-600 font-medium">
                          {revenueGrowth.toFixed(1)}% vs last month
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Revenue Breakdown */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900 text-sm">Revenue Breakdown</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-700">Service Revenue</span>
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(revenueData.breakdown.services)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-700">Subscriptions</span>
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(revenueData.breakdown.subscriptions)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-700">Fees & Charges</span>
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(revenueData.breakdown.fees)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Revenue Periods */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-xs text-gray-600 mb-1">Today</p>
                    <p className="text-lg font-bold text-gray-900">
                      {formatCurrency(revenueData.today)}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-xs text-gray-600 mb-1">This Week</p>
                    <p className="text-lg font-bold text-gray-900">
                      {formatCurrency(revenueData.thisWeek)}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-xs text-gray-600 mb-1">This Year</p>
                    <p className="text-lg font-bold text-gray-900">
                      {formatCurrency(revenueData.thisYear)}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-xs text-gray-600 mb-1">Last Month</p>
                    <p className="text-lg font-bold text-gray-900">
                      {formatCurrency(revenueData.lastMonth)}
                    </p>
                  </div>
                </div>

                {/* Monthly Trend Chart Placeholder */}
                <div className="pt-4 border-t border-gray-200">
                  <h3 className="font-semibold text-gray-900 text-sm mb-3">Monthly Trend</h3>
                  <div className="relative h-32 bg-gray-50 rounded-lg p-4 flex items-end justify-between gap-2">
                    {revenueData.monthlyTrend.map((item, index) => {
                      const maxRevenue = Math.max(...revenueData.monthlyTrend.map((i) => i.revenue));
                      const height = (item.revenue / maxRevenue) * 100;
                      return (
                        <div key={index} className="flex-1 flex flex-col items-center gap-2">
                          <div className="relative w-full bg-gray-200 rounded-t" style={{ height: '100%' }}>
                            <div
                              className="absolute bottom-0 w-full bg-primary-600 rounded-t transition-all duration-500"
                              style={{ height: `${height}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-600">{item.month}</span>
                          <span className="text-xs font-medium text-gray-900">
                            ${(item.revenue / 1000).toFixed(0)}k
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Calendar className="text-primary-600" size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Recent Bookings</h2>
                  <p className="text-sm text-gray-600">Latest service bookings and status</p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardBody>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Booking ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Customer</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Provider</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Service</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Vehicle</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date & Time</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <span className="font-mono text-sm text-gray-900">{booking.id}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-900">{booking.customer}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-600">{booking.provider}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-900">{booking.service}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-600">{booking.vehicle}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm">
                          <div className="text-gray-900">{formatDate(booking.date)}</div>
                          <div className="text-gray-500 text-xs">{booking.time}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-semibold text-gray-900">
                          {formatCurrency(booking.amount)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="status" type={getStatusType(booking.status)}>
                          {booking.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card hover>
            <CardBody>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Users className="text-primary-600" size={24} />
                </div>
                <h3 className="font-semibold text-gray-900">Manage Users</h3>
                <p className="text-sm text-gray-600">View all users</p>
              </div>
            </CardBody>
          </Card>

          <Card hover>
            <CardBody>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-green-600" size={24} />
                </div>
                <h3 className="font-semibold text-gray-900">Analytics</h3>
                <p className="text-sm text-gray-600">View reports</p>
              </div>
            </CardBody>
          </Card>

          <Card hover>
            <CardBody>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Settings className="text-blue-600" size={24} />
                </div>
                <h3 className="font-semibold text-gray-900">Settings</h3>
                <p className="text-sm text-gray-600">System config</p>
              </div>
            </CardBody>
          </Card>

          <Card hover>
            <CardBody>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="text-yellow-600" size={24} />
                </div>
                <h3 className="font-semibold text-gray-900">Reports</h3>
                <p className="text-sm text-gray-600">Generate reports</p>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* All Vehicles Section */}
        <AllVehicles />
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
