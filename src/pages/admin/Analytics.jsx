import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Car,
  Wrench,
  BarChart3,
  PieChart,
  Activity,
  Calendar,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/Card';
import StatCard from '../../components/StatCard';
import Select from '../../components/Select';
import { customers, providers, serviceRequests } from '../../data/mockData';
import { formatCurrency } from '../../utils/helpers';

/**
 * Analytics page
 * Admin analytics and reporting dashboard
 */
const Analytics = () => {
  const [timeRange, setTimeRange] = useState('month');

  // Calculate analytics data
  const analytics = {
    totalRevenue: serviceRequests
      .filter(r => r.status === 'completed')
      .reduce((sum, r) => sum + r.estimatedCost, 0),
    monthlyRevenue: 125000.00,
    revenueGrowth: 15.2,
    totalCustomers: customers.length,
    customerGrowth: 12.5,
    totalProviders: providers.length,
    providerGrowth: 8.3,
    totalBookings: serviceRequests.length,
    bookingGrowth: 18.5,
    averageOrderValue: 125.50,
    completionRate: 94.5,
    customerRetention: 87.3,
  };

  // Revenue by service type
  const revenueByService = [
    { service: 'Oil Change', revenue: 12500, count: 250 },
    { service: 'Brake Service', revenue: 18900, count: 126 },
    { service: 'AC Repair', revenue: 22500, count: 90 },
    { service: 'Battery Replacement', revenue: 16500, count: 110 },
    { service: 'Tire Service', revenue: 15200, count: 190 },
    { service: 'Engine Diagnostic', revenue: 18000, count: 120 },
  ];

  // Monthly trends
  const monthlyTrends = [
    { month: 'Jan', revenue: 98000, bookings: 420, customers: 1150 },
    { month: 'Feb', revenue: 105000, bookings: 450, customers: 1180 },
    { month: 'Mar', revenue: 112000, bookings: 480, customers: 1200 },
    { month: 'Apr', revenue: 108500, bookings: 465, customers: 1190 },
    { month: 'May', revenue: 125000, bookings: 520, customers: 1250 },
  ];

  // Provider performance
  const topProviders = providers
    .sort((a, b) => b.totalEarnings - a.totalEarnings)
    .slice(0, 5);

  return (
    <DashboardLayout role="admin" userName="Admin User" userEmail="admin@reviveride.com">
      <div className="space-y-6">
        <PageHeader
          title="Analytics & Reports"
          description="Comprehensive analytics and performance metrics"
          actions={
            <Select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              options={[
                { value: 'week', label: 'This Week' },
                { value: 'month', label: 'This Month' },
                { value: 'year', label: 'This Year' },
              ]}
              className="w-48"
            />
          }
        />

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Revenue"
            value={formatCurrency(analytics.monthlyRevenue)}
            icon={DollarSign}
            color="success"
            trend="up"
            trendValue={`${analytics.revenueGrowth}% growth`}
          />
          <StatCard
            title="Total Customers"
            value={analytics.totalCustomers}
            icon={Users}
            color="primary"
            trend="up"
            trendValue={`${analytics.customerGrowth}% growth`}
          />
          <StatCard
            title="Total Providers"
            value={analytics.totalProviders}
            icon={Wrench}
            color="primary"
            trend="up"
            trendValue={`${analytics.providerGrowth}% growth`}
          />
          <StatCard
            title="Total Bookings"
            value={analytics.totalBookings}
            icon={Calendar}
            color="primary"
            trend="up"
            trendValue={`${analytics.bookingGrowth}% growth`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Trend */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="text-primary-600" size={20} />
                <h2 className="text-lg font-semibold text-gray-900">Revenue Trend</h2>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <div className="relative h-64 bg-gray-50 rounded-lg p-4 flex items-end justify-between gap-2">
                  {monthlyTrends.map((item, index) => {
                    const maxRevenue = Math.max(...monthlyTrends.map((i) => i.revenue));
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
            </CardBody>
          </Card>

          {/* Revenue by Service Type */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <PieChart className="text-primary-600" size={20} />
                <h2 className="text-lg font-semibold text-gray-900">Revenue by Service</h2>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                {revenueByService.map((item, index) => {
                  const totalRevenue = revenueByService.reduce((sum, r) => sum + r.revenue, 0);
                  const percentage = (item.revenue / totalRevenue) * 100;
                  return (
                    <div key={index} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-gray-900">{item.service}</span>
                        <span className="text-gray-600">{formatCurrency(item.revenue)}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{percentage.toFixed(1)}% of total</span>
                        <span>{item.count} bookings</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Top Providers */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="text-primary-600" size={20} />
              <h2 className="text-lg font-semibold text-gray-900">Top Performing Providers</h2>
            </div>
          </CardHeader>
          <CardBody>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Provider</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Total Bookings</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Total Earnings</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Rating</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {topProviders.map((provider) => (
                    <tr
                      key={provider.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <span className="font-medium text-gray-900">{provider.name}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-600">{provider.totalBookings}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-semibold text-gray-900">
                          {formatCurrency(provider.totalEarnings)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-400">★</span>
                          <span className="text-sm font-medium text-gray-900">{provider.rating}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          provider.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {provider.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>

        {/* Additional Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardBody>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Average Order Value</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(analytics.averageOrderValue)}
                </p>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Completion Rate</p>
                <p className="text-2xl font-bold text-success-600">{analytics.completionRate}%</p>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Customer Retention</p>
                <p className="text-2xl font-bold text-primary-600">{analytics.customerRetention}%</p>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;

