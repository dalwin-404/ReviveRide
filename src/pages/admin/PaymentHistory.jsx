import React, { useState } from 'react';
import {
  DollarSign,
  Search,
  Download,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  CreditCard,
  Wallet,
  Banknote,
  Calendar,
  Eye,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import Card, { CardHeader, CardBody } from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Input from '../../components/Input';
import Select from '../../components/Select';
import { formatCurrency, formatDate, formatDateTime } from '../../utils/helpers';

/**
 * Payment History page
 * Admin page for viewing and managing all payment transactions
 */
const PaymentHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [methodFilter, setMethodFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  // Mock payment data
  const [payments, setPayments] = useState([
    {
      id: 'PAY001',
      bookingId: 'SR001',
      customer: 'John Smith',
      customerId: 'U001',
      provider: 'AutoCare Pro',
      providerId: 'U003',
      service: 'Oil Change & Tire Rotation',
      amount: 89.99,
      method: 'creditCard',
      status: 'completed',
      transactionId: 'TXN-2024-001',
      paidAt: '2024-01-21T10:50:00Z',
      createdAt: '2024-01-21T10:45:00Z',
    },
    {
      id: 'PAY002',
      bookingId: 'SR002',
      customer: 'Sarah Johnson',
      customerId: 'U002',
      provider: 'QuickFix Auto',
      providerId: 'U004',
      service: 'Brake Inspection',
      amount: 150.00,
      method: 'paypal',
      status: 'pending',
      transactionId: 'TXN-2024-002',
      createdAt: '2024-01-21T14:00:00Z',
    },
    {
      id: 'PAY003',
      bookingId: 'SR003',
      customer: 'Michael Brown',
      customerId: 'U006',
      provider: 'Elite Auto Service',
      providerId: 'U007',
      service: 'Battery Replacement',
      amount: 199.99,
      method: 'creditCard',
      status: 'completed',
      transactionId: 'TXN-2024-003',
      paidAt: '2024-01-20T16:50:00Z',
      createdAt: '2024-01-20T16:45:00Z',
    },
    {
      id: 'PAY004',
      bookingId: 'SR004',
      customer: 'Emily Davis',
      customerId: 'U008',
      provider: 'AutoCare Pro',
      providerId: 'U003',
      service: 'Full Service & Inspection',
      amount: 299.99,
      method: 'creditCard',
      status: 'completed',
      transactionId: 'TXN-2024-004',
      paidAt: '2024-01-21T12:35:00Z',
      createdAt: '2024-01-21T12:30:00Z',
    },
    {
      id: 'PAY005',
      bookingId: 'SR005',
      customer: 'David Wilson',
      customerId: 'U002',
      provider: 'QuickFix Auto',
      providerId: 'U004',
      service: 'AC System Repair',
      amount: 450.00,
      method: 'bankTransfer',
      status: 'pending',
      transactionId: 'TXN-2024-005',
      createdAt: '2024-01-19T11:25:00Z',
    },
    {
      id: 'PAY006',
      bookingId: 'SR006',
      customer: 'Lisa Anderson',
      customerId: 'U001',
      provider: 'Elite Auto Service',
      providerId: 'U007',
      service: 'Tire Replacement',
      amount: 320.00,
      method: 'creditCard',
      status: 'completed',
      transactionId: 'TXN-2024-006',
      paidAt: '2024-01-20T16:50:00Z',
      createdAt: '2024-01-20T16:45:00Z',
    },
    {
      id: 'PAY007',
      bookingId: 'SR007',
      customer: 'John Smith',
      customerId: 'U001',
      provider: 'AutoCare Pro',
      providerId: 'U003',
      service: 'Tire Rotation',
      amount: 29.99,
      method: 'creditCard',
      status: 'failed',
      transactionId: 'TXN-2024-007',
      createdAt: '2024-01-20T15:35:00Z',
      failedAt: '2024-01-20T15:40:00Z',
    },
    {
      id: 'PAY008',
      bookingId: 'SR008',
      customer: 'Sarah Johnson',
      customerId: 'U002',
      provider: 'QuickFix Auto',
      providerId: 'U004',
      service: 'Oil Change',
      amount: 49.99,
      method: 'paypal',
      status: 'completed',
      transactionId: 'TXN-2024-008',
      paidAt: '2024-01-18T10:20:00Z',
      createdAt: '2024-01-18T10:15:00Z',
    },
  ]);

  // Filter payments
  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.bookingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;
    const matchesMethod = methodFilter === 'all' || payment.method === methodFilter;

    let matchesDate = true;
    if (dateFilter === 'today') {
      const today = new Date().toISOString().split('T')[0];
      matchesDate = payment.createdAt.startsWith(today);
    } else if (dateFilter === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      matchesDate = new Date(payment.createdAt) >= weekAgo;
    } else if (dateFilter === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      matchesDate = new Date(payment.createdAt) >= monthAgo;
    }

    return matchesSearch && matchesStatus && matchesMethod && matchesDate;
  });

  // Get payment method icon
  const getPaymentMethodIcon = (method) => {
    const icons = {
      creditCard: CreditCard,
      paypal: Wallet,
      bankTransfer: Banknote,
    };
    return icons[method] || CreditCard;
  };

  // Get payment method label
  const getPaymentMethodLabel = (method) => {
    const labels = {
      creditCard: 'Credit Card',
      paypal: 'PayPal',
      bankTransfer: 'Bank Transfer',
    };
    return labels[method] || method;
  };

  // Calculate totals
  const totalRevenue = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = payments
    .filter((p) => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);
  const failedAmount = payments
    .filter((p) => p.status === 'failed')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <DashboardLayout role="admin" userName="Admin User" userEmail="admin@reviveride.com">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Payment History</h1>
            <p className="text-gray-600 mt-1">View and manage all payment transactions</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download size={16} className="mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-success-600">{formatCurrency(totalRevenue)}</p>
                </div>
                <DollarSign className="text-success-600" size={32} />
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Payments</p>
                  <p className="text-2xl font-bold text-warning-600">{formatCurrency(pendingAmount)}</p>
                </div>
                <Clock className="text-warning-600" size={32} />
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Failed Payments</p>
                  <p className="text-2xl font-bold text-red-600">{formatCurrency(failedAmount)}</p>
                </div>
                <XCircle className="text-red-600" size={32} />
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Transactions</p>
                  <p className="text-2xl font-bold text-gray-900">{payments.length}</p>
                </div>
                <CreditCard className="text-primary-600" size={32} />
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardBody>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  placeholder="Search by payment ID, booking ID, customer, provider, or transaction ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={[
                  { value: 'all', label: 'All Status' },
                  { value: 'completed', label: 'Completed' },
                  { value: 'pending', label: 'Pending' },
                  { value: 'failed', label: 'Failed' },
                ]}
                className="sm:w-48"
              />
              <Select
                value={methodFilter}
                onChange={(e) => setMethodFilter(e.target.value)}
                options={[
                  { value: 'all', label: 'All Methods' },
                  { value: 'creditCard', label: 'Credit Card' },
                  { value: 'paypal', label: 'PayPal' },
                  { value: 'bankTransfer', label: 'Bank Transfer' },
                ]}
                className="sm:w-48"
              />
              <Select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                options={[
                  { value: 'all', label: 'All Dates' },
                  { value: 'today', label: 'Today' },
                  { value: 'week', label: 'This Week' },
                  { value: 'month', label: 'This Month' },
                ]}
                className="sm:w-48"
              />
            </div>
          </CardBody>
        </Card>

        {/* Payments Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Payments ({filteredPayments.length})
              </h2>
            </div>
          </CardHeader>
          <CardBody>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Payment ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Booking ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Customer</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Provider</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Service</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Method</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.length === 0 ? (
                    <tr>
                      <td colSpan="10" className="text-center py-12 text-gray-500">
                        No payments found
                      </td>
                    </tr>
                  ) : (
                    filteredPayments.map((payment) => {
                      const MethodIcon = getPaymentMethodIcon(payment.method);
                      return (
                        <tr
                          key={payment.id}
                          className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                        >
                          <td className="py-4 px-4">
                            <span className="font-mono text-sm text-gray-900">{payment.id}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="font-mono text-sm text-gray-600">{payment.bookingId}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-sm text-gray-900">{payment.customer}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-sm text-gray-600">{payment.provider}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-sm text-gray-900">{payment.service}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="font-semibold text-gray-900">
                              {formatCurrency(payment.amount)}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <MethodIcon size={16} className="text-gray-400" />
                              <span className="text-sm text-gray-600">
                                {getPaymentMethodLabel(payment.method)}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <Badge
                              variant="status"
                              type={
                                payment.status === 'completed'
                                  ? 'completed'
                                  : payment.status === 'pending'
                                  ? 'pending'
                                  : 'cancelled'
                              }
                            >
                              {payment.status}
                            </Badge>
                          </td>
                          <td className="py-4 px-4">
                            <div className="text-sm">
                              {payment.paidAt ? (
                                <>
                                  <p className="text-gray-900">{formatDate(payment.paidAt)}</p>
                                  <p className="text-xs text-gray-500">
                                    {formatDateTime(payment.paidAt).split(',')[1]?.trim()}
                                  </p>
                                </>
                              ) : payment.failedAt ? (
                                <>
                                  <p className="text-gray-900">{formatDate(payment.failedAt)}</p>
                                  <p className="text-xs text-red-500">Failed</p>
                                </>
                              ) : (
                                <>
                                  <p className="text-gray-900">{formatDate(payment.createdAt)}</p>
                                  <p className="text-xs text-gray-500">Pending</p>
                                </>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => alert(`View payment ${payment.id} details`)}
                              title="View Details"
                            >
                              <Eye size={16} />
                            </Button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default PaymentHistory;

