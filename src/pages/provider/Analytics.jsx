import React, { useState } from 'react';
import {
  TrendingUp,
  DollarSign,
  Calendar,
  Star,
  BarChart3,
  Activity,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/Card';
import StatCard from '../../components/StatCard';
import Select from '../../components/Select';
import { formatCurrency } from '../../utils/helpers';

/**
 * Provider Analytics page
 * Analytics dashboard for service providers
 */
const ProviderAnalytics = () => {
  const [timeRange, setTimeRange] = useState('month');

  // Mock provider analytics data
  const analytics = {
    totalEarnings: 24500.00,
    monthlyEarnings: 8500.00,
    earningsGrowth: 12.5,
    totalBookings: 245,
    completedBookings: 230,
    pendingBookings: 8,
    averageRating: 4.8,
    totalCustomers: 180,
    customerGrowth: 8.3,
  };

  // Monthly earnings trend
  const monthlyEarnings = [
    { month: 'Jan', earnings: 7200 },
    { month: 'Feb', earnings: 7800 },
    { month: 'Mar', earnings: 8200 },
    { month: 'Apr', earnings: 8000 },
    { month: 'May', earnings: 8500 },
  ];

  // Service breakdown
  const serviceBreakdown = [
    { service: 'Oil Change', count: 120, revenue: 5880 },
    { service: 'Brake Service', count: 65, revenue: 9750 },
    { service: 'AC Repair', count: 40, revenue: 10000 },
    { service: 'Tire Service', count: 20, revenue: 6400 },
  ];

  return (
    <DashboardLayout role="provider" userName="AutoCare Pro" userEmail="contact@autocarepro.com">
      <div className="space-y-6">
        <PageHeader
          title="Analytics"
          description="Track your business performance and earnings"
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
            title="Total Earnings"
            value={formatCurrency(analytics.totalEarnings)}
            icon={DollarSign}
            color="success"
            trend="up"
            trendValue={`${analytics.earningsGrowth}% growth`}
          />
          <StatCard
            title="Total Bookings"
            value={analytics.totalBookings}
            icon={Calendar}
            color="primary"
          />
          <StatCard
            title="Average Rating"
            value={analytics.averageRating}
            icon={Star}
            color="success"
          />
          <StatCard
            title="Total Customers"
            value={analytics.totalCustomers}
            icon={Activity}
            color="primary"
            trend="up"
            trendValue={`${analytics.customerGrowth}% growth`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Earnings Trend */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="text-primary-600" size={20} />
                <h2 className="text-lg font-semibold text-gray-900">Earnings Trend</h2>
              </div>
            </CardHeader>
            <CardBody>
              <div className="relative h-64 bg-gray-50 rounded-lg p-4 flex items-end justify-between gap-2">
                {monthlyEarnings.map((item, index) => {
                  const maxEarnings = Math.max(...monthlyEarnings.map((i) => i.earnings));
                  const height = (item.earnings / maxEarnings) * 100;
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div className="relative w-full bg-gray-200 rounded-t" style={{ height: '100%' }}>
                        <div
                          className="absolute bottom-0 w-full bg-success-600 rounded-t transition-all duration-500"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-600">{item.month}</span>
                      <span className="text-xs font-medium text-gray-900">
                        ${(item.earnings / 1000).toFixed(1)}k
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>

          {/* Service Breakdown */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="text-primary-600" size={20} />
                <h2 className="text-lg font-semibold text-gray-900">Service Breakdown</h2>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                {serviceBreakdown.map((item, index) => {
                  const totalRevenue = serviceBreakdown.reduce((sum, s) => sum + s.revenue, 0);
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
                        <span>{item.count} bookings</span>
                        <span>{percentage.toFixed(1)}% of revenue</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Booking Status */}
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-gray-900">Booking Status</h2>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-gray-600 mb-1">Completed</p>
                <p className="text-3xl font-bold text-green-600">{analytics.completedBookings}</p>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm text-gray-600 mb-1">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">{analytics.pendingBookings}</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-600 mb-1">Completion Rate</p>
                <p className="text-3xl font-bold text-blue-600">
                  {((analytics.completedBookings / analytics.totalBookings) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ProviderAnalytics;

