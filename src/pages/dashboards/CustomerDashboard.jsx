import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Car, 
  Calendar, 
  Wrench, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  Plus,
  Bell,
  AlertCircle,
  Info,
  X
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import StatCard from '../../components/StatCard';
import Card, { CardHeader, CardBody } from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import { formatCurrency, formatDate } from '../../utils/helpers';

/**
 * Customer Dashboard page
 * Overview for vehicle owners/customers with active bookings, services, and notifications
 */
const CustomerDashboard = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([
    {
      id: 'N001',
      type: 'info',
      title: 'Service Reminder',
      message: 'Your Toyota Camry is due for an oil change in 5 days',
      time: '2 hours ago',
      read: false,
    },
    {
      id: 'N002',
      type: 'success',
      title: 'Service Completed',
      message: 'Oil change for Honda Civic has been completed',
      time: '1 day ago',
      read: false,
    },
    {
      id: 'N003',
      type: 'warning',
      title: 'Payment Pending',
      message: 'Payment of $89.99 for brake inspection is pending',
      time: '2 days ago',
      read: true,
    },
  ]);

  // Mock data for customer dashboard
  const stats = {
    activeBookings: 2,
    completedServices: 8,
    totalSpent: 1250.00,
    vehicles: 2,
  };

  const activeBookings = [
    {
      id: 'SR001',
      service: 'Oil Change',
      vehicle: 'Toyota Camry 2020',
      provider: 'AutoCare Pro',
      scheduledDate: '2024-01-20',
      scheduledTime: '10:00 AM',
      status: 'confirmed',
      estimatedCost: 45.99,
      priority: 'normal',
    },
    {
      id: 'SR002',
      service: 'Tire Rotation',
      vehicle: 'Honda Civic 2019',
      provider: 'QuickLube Express',
      scheduledDate: '2024-01-22',
      scheduledTime: '2:00 PM',
      status: 'pending',
      estimatedCost: 29.99,
      priority: 'normal',
    },
  ];

  const recentCompletedServices = [
    {
      id: 'SR003',
      service: 'Brake Inspection',
      vehicle: 'Toyota Camry 2020',
      provider: 'AutoCare Pro',
      completedDate: '2024-01-15',
      cost: 89.99,
      status: 'completed',
    },
    {
      id: 'SR004',
      service: 'Battery Replacement',
      vehicle: 'Honda Civic 2019',
      provider: 'Master Mechanic',
      completedDate: '2024-01-10',
      cost: 149.99,
      status: 'completed',
    },
  ];

  // Handle service card click
  const handleServiceClick = (serviceId) => {
    // Navigate to track service page
    navigate(`/dashboard/customer/track-service/${serviceId}`);
  };

  // Handle notification dismiss
  const handleDismissNotification = (notificationId) => {
    setNotifications(notifications.filter(n => n.id !== notificationId));
  };

  // Mark notification as read
  const handleMarkAsRead = (notificationId) => {
    setNotifications(notifications.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    ));
  };

  // Get notification icon
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="text-success-600" size={20} />;
      case 'warning':
        return <AlertCircle className="text-warning-600" size={20} />;
      default:
        return <Info className="text-info-600" size={20} />;
    }
  };

  // Get notification color
  const getNotificationColor = (type) => {
    switch (type) {
      case 'success':
        return 'bg-success-50 border-success-200';
      case 'warning':
        return 'bg-warning-50 border-warning-200';
      default:
        return 'bg-info-50 border-info-200';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <DashboardLayout 
      role="customer" 
      userName="John Smith" 
      userEmail="john.smith@email.com"
    >
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's an overview of your vehicles and services.</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Active Bookings"
            value={stats.activeBookings}
            icon={Calendar}
            color="primary"
            subtitle="Upcoming appointments"
          />
          <StatCard
            title="Completed Services"
            value={stats.completedServices}
            icon={CheckCircle}
            color="success"
            subtitle="Total services done"
          />
          <StatCard
            title="Total Spent"
            value={formatCurrency(stats.totalSpent)}
            icon={DollarSign}
            color="success"
            subtitle="This year"
          />
          <StatCard
            title="My Vehicles"
            value={stats.vehicles}
            icon={Car}
            color="primary"
            subtitle="Registered vehicles"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Bookings List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Active Bookings</h2>
                  <Badge variant="status" type="pending">
                    {stats.activeBookings} Active
                  </Badge>
                </div>
              </CardHeader>
              <CardBody>
                {activeBookings.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Calendar className="mx-auto mb-3 text-gray-400" size={40} />
                    <p>No active bookings</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {activeBookings.map((booking) => (
                      <div
                        key={booking.id}
                        onClick={() => handleServiceClick(booking.id)}
                        className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all duration-200 cursor-pointer group"
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            handleServiceClick(booking.id);
                          }
                        }}
                        aria-label={`View booking ${booking.id} details`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                                {booking.service}
                              </h3>
                              <Badge variant="status" type={booking.status} />
                              <Badge variant="priority" type={booking.priority} />
                            </div>
                            <p className="text-sm text-gray-600">{booking.vehicle}</p>
                            <p className="text-xs text-gray-500 mt-1">{booking.provider}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">{formatCurrency(booking.estimatedCost)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 pt-3 border-t border-gray-100">
                          <div className="flex items-center gap-1">
                            <Calendar size={14} aria-hidden="true" />
                            <span>{formatDate(booking.scheduledDate)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={14} aria-hidden="true" />
                            <span>{booking.scheduledTime}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>

            {/* Recent Completed Services */}
            <Card className="mt-6">
              <CardHeader>
                <h2 className="text-lg font-semibold text-gray-900">Recent Completed Services</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-3">
                  {recentCompletedServices.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => handleServiceClick(service.id)}
                      className="p-4 border border-gray-200 rounded-lg hover:border-success-300 hover:shadow-md transition-all duration-200 cursor-pointer group"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          handleServiceClick(service.id);
                        }
                      }}
                      aria-label={`View service ${service.id} details`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-gray-900 group-hover:text-success-600 transition-colors">
                              {service.service}
                            </h3>
                            <Badge variant="status" type={service.status} />
                          </div>
                          <p className="text-sm text-gray-600">{service.vehicle}</p>
                          <p className="text-xs text-gray-500 mt-1">{service.provider}</p>
                          <p className="text-xs text-gray-500 mt-1">Completed on {formatDate(service.completedDate)}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">{formatCurrency(service.cost)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Right Sidebar - Quick Actions & Notifications */}
          <div className="space-y-6">
            {/* Quick Action Buttons */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-3">
                  <Link to="/dashboard/customer/book-service" className="w-full">
                    <Button
                      className="w-full justify-start group"
                    >
                      <Plus size={20} className="mr-2 group-hover:rotate-90 transition-transform" aria-hidden="true" />
                      Schedule New Service
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => alert('Add vehicle')}
                  >
                    <Car size={20} className="mr-2" aria-hidden="true" />
                    Add Vehicle
                  </Button>
                  <Link to="/dashboard/customer/calendar" className="w-full">
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                    >
                      <Calendar size={20} className="mr-2" aria-hidden="true" />
                      View Calendar
                    </Button>
                  </Link>
                  <Link to="/dashboard/customer/history" className="w-full">
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                    >
                      <Wrench size={20} className="mr-2" aria-hidden="true" />
                      Service History
                    </Button>
                  </Link>
                </div>
              </CardBody>
            </Card>

            {/* Notifications Panel */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bell size={20} className="text-gray-600" aria-hidden="true" />
                    <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
                  </div>
                  {unreadCount > 0 && (
                    <Badge variant="status" type="pending">
                      {unreadCount} New
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardBody>
                {notifications.length === 0 ? (
                  <div className="text-center py-6 text-gray-500">
                    <Bell className="mx-auto mb-2 text-gray-400" size={32} />
                    <p className="text-sm">No notifications</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-3 rounded-lg border transition-all duration-200 ${
                          notification.read 
                            ? 'bg-white border-gray-200' 
                            : `${getNotificationColor(notification.type)} border-l-4`
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2 flex-1">
                            <div className="mt-0.5">
                              {getNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-medium text-sm text-gray-900">
                                  {notification.title}
                                </h4>
                                {!notification.read && (
                                  <div className="w-2 h-2 bg-primary-600 rounded-full" aria-label="Unread"></div>
                                )}
                              </div>
                              <p className="text-xs text-gray-600 mb-1">
                                {notification.message}
                              </p>
                              <p className="text-xs text-gray-500">
                                {notification.time}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleDismissNotification(notification.id)}
                            className="p-1 text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
                            aria-label={`Dismiss notification ${notification.id}`}
                          >
                            <X size={16} />
                          </button>
                        </div>
                        {!notification.read && (
                          <button
                            onClick={() => handleMarkAsRead(notification.id)}
                            className="mt-2 text-xs text-primary-600 hover:text-primary-700 font-medium"
                          >
                            Mark as read
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CustomerDashboard;
