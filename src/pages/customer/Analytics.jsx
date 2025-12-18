import React, { useState } from 'react';
import {
  TrendingUp,
  DollarSign,
  Car,
  Calendar,
  Wrench,
  BarChart3,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/Card';
import StatCard from '../../components/StatCard';
import Select from '../../components/Select';
import { formatCurrency } from '../../utils/helpers';

/**
 * Customer Analytics page
 * Analytics dashboard for customers
 */
const CustomerAnalytics = () => {
  const [timeRange, setTimeRange] = useState('month');

  // Mock customer analytics data
  const analytics = {
    totalSpent: 1250.00,
    monthlySpent: 320.00,
    totalServices: 8,
    vehiclesOwned: 2,
    averageServiceCost: 156.25,
    nextServiceDue: '2024-02-05',
  };

  // Spending trend
  const spendingTrend = [
    { month: 'Jan', spent: 280 },
    { month: 'Feb', spent: 320 },
    { month: 'Mar', spent: 250 },
    { month: 'Apr', spent: 300 },
    { month: 'May', spent: 320 },
  ];

  // Service history
  const serviceHistory = [
    { service: 'Oil Change', cost: 45.99, date: '2024-01-05' },
    { service: 'Brake Service', cost: 89.99, date: '2023-12-15' },
    { service: 'Tire Rotation', cost: 29.99, date: '2023-11-20' },
    { service: 'AC Repair', cost: 250.00, date: '2023-10-10' },
  ];

  return (
    <DashboardLayout role="customer" userName="John Smith" userEmail="john.smith@email.com">
      <div className="space-y-6">
        <PageHeader
          title="My Analytics"
          description="Track your vehicle maintenance spending and history"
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
            title="Total Spent"
            value={formatCurrency(analytics.totalSpent)}
            icon={DollarSign}
            color="primary"
          />
          <StatCard
            title="Total Services"
            value={analytics.totalServices}
            icon={Wrench}
            color="primary"
          />
          <StatCard
            title="Vehicles Owned"
            value={analytics.vehiclesOwned}
            icon={Car}
            color="primary"
          />
          <StatCard
            title="Avg Service Cost"
            value={formatCurrency(analytics.averageServiceCost)}
            icon={TrendingUp}
            color="primary"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Spending Trend */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="text-primary-600" size={20} />
                <h2 className="text-lg font-semibold text-gray-900">Spending Trend</h2>
              </div>
            </CardHeader>
            <CardBody>
              <div className="relative h-64 bg-gray-50 rounded-lg p-4 flex items-end justify-between gap-2">
                {spendingTrend.map((item, index) => {
                  const maxSpent = Math.max(...spendingTrend.map((i) => i.spent));
                  const height = (item.spent / maxSpent) * 100;
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div className="relative w-full bg-gray-200 rounded-t" style={{ height: '100%' }}>
                        <div
                          className="absolute bottom-0 w-full bg-primary-600 rounded-t transition-all duration-500"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-600">{item.month}</span>
                      <span className="text-xs font-medium text-gray-900">${item.spent}</span>
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>

          {/* Service History */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="text-primary-600" size={20} />
                <h2 className="text-lg font-semibold text-gray-900">Recent Services</h2>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                {serviceHistory.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{item.service}</p>
                      <p className="text-xs text-gray-500">{item.date}</p>
                    </div>
                    <span className="font-semibold text-gray-900">{formatCurrency(item.cost)}</span>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CustomerAnalytics;

