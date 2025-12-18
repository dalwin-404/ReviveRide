import React, { useState } from 'react';
import {
  Calendar,
  Search,
  Filter,
  Edit,
  Eye,
  Download,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import Card, { CardHeader, CardBody } from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Input from '../../components/Input';
import Select from '../../components/Select';
import { formatCurrency, formatDate, formatDateTime } from '../../utils/helpers';

/**
 * Booking Management page
 * Admin page for managing all service bookings
 */
const BookingManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  // Mock booking data
  const [bookings, setBookings] = useState([
    {
      id: 'SR001',
      customer: 'John Smith',
      customerId: 'U001',
      provider: 'AutoCare Pro',
      providerId: 'U003',
      service: 'Oil Change & Tire Rotation',
      vehicle: 'Toyota Camry 2020',
      licensePlate: 'ABC-1234',
      scheduledDate: '2024-01-21',
      scheduledTime: '10:00 AM',
      status: 'completed',
      amount: 89.99,
      priority: 'normal',
      createdAt: '2024-01-15T08:30:00Z',
      completedAt: '2024-01-21T10:45:00Z',
    },
    {
      id: 'SR002',
      customer: 'Sarah Johnson',
      customerId: 'U002',
      provider: 'QuickFix Auto',
      providerId: 'U004',
      service: 'Brake Inspection',
      vehicle: 'Honda Civic 2019',
      licensePlate: 'XYZ-5678',
      scheduledDate: '2024-01-21',
      scheduledTime: '2:00 PM',
      status: 'in-progress',
      amount: 150.00,
      priority: 'high',
      createdAt: '2024-01-18T14:15:00Z',
    },
    {
      id: 'SR003',
      customer: 'Michael Brown',
      customerId: 'U006',
      provider: 'Elite Auto Service',
      providerId: 'U007',
      service: 'Battery Replacement',
      vehicle: 'Ford F-150 2021',
      licensePlate: 'DEF-9012',
      scheduledDate: '2024-01-22',
      scheduledTime: '9:00 AM',
      status: 'pending',
      amount: 199.99,
      priority: 'urgent',
      createdAt: '2024-01-20T16:45:00Z',
    },
    {
      id: 'SR004',
      customer: 'Emily Davis',
      customerId: 'U008',
      provider: 'AutoCare Pro',
      providerId: 'U003',
      service: 'Full Service & Inspection',
      vehicle: 'BMW 3 Series 2020',
      licensePlate: 'GHI-3456',
      scheduledDate: '2024-01-21',
      scheduledTime: '11:00 AM',
      status: 'completed',
      amount: 299.99,
      priority: 'normal',
      createdAt: '2024-01-10T10:00:00Z',
      completedAt: '2024-01-21T12:30:00Z',
    },
    {
      id: 'SR005',
      customer: 'David Wilson',
      customerId: 'U002',
      provider: 'QuickFix Auto',
      providerId: 'U004',
      service: 'AC System Repair',
      vehicle: 'Mercedes-Benz C-Class 2019',
      licensePlate: 'JKL-7890',
      scheduledDate: '2024-01-23',
      scheduledTime: '3:00 PM',
      status: 'pending',
      amount: 450.00,
      priority: 'normal',
      createdAt: '2024-01-19T11:20:00Z',
    },
    {
      id: 'SR006',
      customer: 'Lisa Anderson',
      customerId: 'U001',
      provider: 'Elite Auto Service',
      providerId: 'U007',
      service: 'Tire Replacement',
      vehicle: 'Audi A4 2020',
      licensePlate: 'MNO-1234',
      scheduledDate: '2024-01-20',
      scheduledTime: '4:00 PM',
      status: 'completed',
      amount: 320.00,
      priority: 'normal',
      createdAt: '2024-01-12T09:15:00Z',
      completedAt: '2024-01-20T16:45:00Z',
    },
    {
      id: 'SR007',
      customer: 'John Smith',
      customerId: 'U001',
      provider: 'AutoCare Pro',
      providerId: 'U003',
      service: 'Tire Rotation',
      vehicle: 'Toyota Camry 2020',
      licensePlate: 'ABC-1234',
      scheduledDate: '2024-01-24',
      scheduledTime: '10:00 AM',
      status: 'cancelled',
      amount: 29.99,
      priority: 'normal',
      createdAt: '2024-01-20T08:00:00Z',
      cancelledAt: '2024-01-20T15:30:00Z',
    },
  ]);

  // Filter bookings
  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.licensePlate.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;

    let matchesDate = true;
    if (dateFilter === 'today') {
      matchesDate = booking.scheduledDate === new Date().toISOString().split('T')[0];
    } else if (dateFilter === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      matchesDate = new Date(booking.scheduledDate) >= weekAgo;
    } else if (dateFilter === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      matchesDate = new Date(booking.scheduledDate) >= monthAgo;
    }

    return matchesSearch && matchesStatus && matchesDate;
  });

  // Handle status update
  const handleStatusUpdate = (bookingId, newStatus) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId
          ? {
              ...booking,
              status: newStatus,
              ...(newStatus === 'completed' && {
                completedAt: new Date().toISOString(),
              }),
            }
          : booking
      )
    );
  };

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

  // Get priority badge type
  const getPriorityType = (priority) => {
    const priorityMap = {
      normal: 'normal',
      high: 'high',
      urgent: 'urgent',
    };
    return priorityMap[priority] || 'normal';
  };

  return (
    <DashboardLayout role="admin" userName="Admin User" userEmail="admin@reviveride.com">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Booking Management</h1>
            <p className="text-gray-600 mt-1">Manage all service bookings and appointments</p>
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
                  <p className="text-sm text-gray-600">Total Bookings</p>
                  <p className="text-2xl font-bold text-gray-900">{bookings.length}</p>
                </div>
                <Calendar className="text-primary-600" size={32} />
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-warning-600">
                    {bookings.filter((b) => b.status === 'pending').length}
                  </p>
                </div>
                <Clock className="text-warning-600" size={32} />
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">In Progress</p>
                  <p className="text-2xl font-bold text-primary-600">
                    {bookings.filter((b) => b.status === 'in-progress').length}
                  </p>
                </div>
                <AlertCircle className="text-primary-600" size={32} />
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-success-600">
                    {bookings.filter((b) => b.status === 'completed').length}
                  </p>
                </div>
                <CheckCircle className="text-success-600" size={32} />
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
                  placeholder="Search by booking ID, customer, provider, service, or vehicle..."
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
                  { value: 'pending', label: 'Pending' },
                  { value: 'in-progress', label: 'In Progress' },
                  { value: 'completed', label: 'Completed' },
                  { value: 'cancelled', label: 'Cancelled' },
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

        {/* Bookings Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Bookings ({filteredBookings.length})
              </h2>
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
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="text-center py-12 text-gray-500">
                        No bookings found
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map((booking) => (
                      <tr
                        key={booking.id}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <span className="font-mono text-sm text-gray-900">{booking.id}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-sm text-gray-900">{booking.customer}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-sm text-gray-600">{booking.provider}</span>
                        </td>
                        <td className="py-4 px-4">
                          <div>
                            <span className="text-sm text-gray-900">{booking.service}</span>
                            {booking.priority !== 'normal' && (
                              <div className="mt-1">
                                <Badge variant="priority" type={getPriorityType(booking.priority)}>
                                  {booking.priority}
                                </Badge>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm">
                            <p className="text-gray-900">{booking.vehicle}</p>
                            <p className="text-xs text-gray-500 font-mono">{booking.licensePlate}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm">
                            <p className="text-gray-900">{formatDate(booking.scheduledDate)}</p>
                            <p className="text-xs text-gray-500">{booking.scheduledTime}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="font-semibold text-gray-900">
                            {formatCurrency(booking.amount)}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <Badge variant="status" type={getStatusType(booking.status)}>
                            {booking.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => alert(`View booking ${booking.id} details`)}
                              title="View Details"
                            >
                              <Eye size={16} />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => alert(`Edit booking ${booking.id}`)}
                              title="Edit"
                            >
                              <Edit size={16} />
                            </Button>
                            {booking.status === 'pending' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleStatusUpdate(booking.id, 'in-progress')}
                                className="text-primary-600 border-primary-300 hover:bg-primary-50"
                                title="Start Service"
                              >
                                <CheckCircle size={16} />
                              </Button>
                            )}
                            {booking.status === 'in-progress' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleStatusUpdate(booking.id, 'completed')}
                                className="text-success-600 border-success-300 hover:bg-success-50"
                                title="Complete"
                              >
                                <CheckCircle size={16} />
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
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

export default BookingManagement;

