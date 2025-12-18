import React, { useState } from 'react';
import {
  Wrench,
  Clock,
  CheckCircle,
  DollarSign,
  Users,
  Calendar,
  MapPin,
  Phone,
  Mail,
  TrendingUp,
  AlertCircle,
  X,
  Check,
  XCircle,
  MessageCircle,
  Car,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import StatCard from '../../components/StatCard';
import Card, { CardHeader, CardBody } from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import { formatCurrency, formatDate, formatDateTime } from '../../utils/helpers';

/**
 * Provider Dashboard page
 * Overview for service providers/mechanics with incoming requests, active jobs, and earnings
 */
const ProviderDashboard = () => {
  // State for managing requests and jobs
  const [incomingRequests, setIncomingRequests] = useState([
    {
      id: 'SR001',
      customer: 'John Smith',
      customerPhone: '+1 (555) 123-4567',
      customerEmail: 'john.smith@email.com',
      vehicle: 'Toyota Camry 2020',
      licensePlate: 'ABC-1234',
      service: 'Oil Change & Tire Rotation',
      location: '123 Main St, City, State 12345',
      scheduledDate: '2024-01-22',
      scheduledTime: '10:00 AM',
      estimatedCost: 89.99,
      priority: 'normal',
      notes: 'Customer prefers morning appointment',
      requestedAt: '2024-01-20T08:30:00Z',
    },
    {
      id: 'SR002',
      customer: 'Sarah Johnson',
      customerPhone: '+1 (555) 234-5678',
      customerEmail: 'sarah.j@email.com',
      vehicle: 'Honda Civic 2019',
      licensePlate: 'XYZ-5678',
      service: 'Brake Inspection & Repair',
      location: '456 Oak Ave, City, State 12345',
      scheduledDate: '2024-01-23',
      scheduledTime: '2:00 PM',
      estimatedCost: 150.00,
      priority: 'high',
      notes: 'Urgent - brakes making noise',
      requestedAt: '2024-01-20T14:15:00Z',
    },
    {
      id: 'SR003',
      customer: 'Michael Brown',
      customerPhone: '+1 (555) 345-6789',
      customerEmail: 'm.brown@email.com',
      vehicle: 'Ford F-150 2021',
      licensePlate: 'DEF-9012',
      service: 'Battery Replacement',
      location: '789 Pine Rd, City, State 12345',
      scheduledDate: '2024-01-24',
      scheduledTime: '9:00 AM',
      estimatedCost: 199.99,
      priority: 'urgent',
      notes: 'Battery completely dead',
      requestedAt: '2024-01-20T16:45:00Z',
    },
  ]);

  const [activeJobs, setActiveJobs] = useState([
    {
      id: 'SR004',
      customer: 'Emily Davis',
      vehicle: 'BMW 3 Series 2020',
      licensePlate: 'GHI-3456',
      service: 'Full Service & Inspection',
      location: '321 Elm St, City, State 12345',
      scheduledDate: '2024-01-21',
      scheduledTime: '11:00 AM',
      estimatedCost: 299.99,
      status: 'in-progress',
      startedAt: '2024-01-21T11:00:00Z',
      currentStep: 'Performing oil change',
      progress: 60,
    },
    {
      id: 'SR005',
      customer: 'David Wilson',
      vehicle: 'Mercedes-Benz C-Class 2019',
      licensePlate: 'JKL-7890',
      service: 'AC System Repair',
      location: '654 Maple Dr, City, State 12345',
      scheduledDate: '2024-01-21',
      scheduledTime: '3:00 PM',
      estimatedCost: 450.00,
      status: 'in-progress',
      startedAt: '2024-01-21T15:00:00Z',
      currentStep: 'Diagnosing AC issue',
      progress: 30,
    },
  ]);

  // Earnings summary data
  const earningsSummary = {
    today: 549.98,
    thisWeek: 2340.00,
    thisMonth: 8750.00,
    lastMonth: 7200.00,
    pending: 749.98,
  };

  // Handle accept request
  const handleAcceptRequest = (requestId) => {
    const request = incomingRequests.find((r) => r.id === requestId);
    if (request) {
      // Move to active jobs
      setActiveJobs((prev) => [
        ...prev,
        {
          ...request,
          status: 'in-progress',
          startedAt: new Date().toISOString(),
          currentStep: 'Service scheduled',
          progress: 0,
        },
      ]);
      // Remove from incoming requests
      setIncomingRequests((prev) => prev.filter((r) => r.id !== requestId));
      alert(`Request ${requestId} accepted! Added to active jobs.`);
    }
  };

  // Handle reject request
  const handleRejectRequest = (requestId) => {
    const request = incomingRequests.find((r) => r.id === requestId);
    if (window.confirm(`Are you sure you want to reject request ${requestId}?`)) {
      setIncomingRequests((prev) => prev.filter((r) => r.id !== requestId));
      alert(`Request ${requestId} has been rejected.`);
    }
  };

  // Handle status update for active job
  const handleStatusUpdate = (jobId, newStatus) => {
    setActiveJobs((prev) =>
      prev.map((job) =>
        job.id === jobId
          ? {
              ...job,
              status: newStatus,
              ...(newStatus === 'completed' && {
                completedAt: new Date().toISOString(),
                progress: 100,
              }),
            }
          : job
      )
    );
    alert(`Job ${jobId} status updated to ${newStatus}`);
  };

  // Handle progress update
  const handleProgressUpdate = (jobId, progress, step) => {
    setActiveJobs((prev) =>
      prev.map((job) =>
        job.id === jobId
          ? {
              ...job,
              progress: Math.min(100, Math.max(0, progress)),
              currentStep: step || job.currentStep,
            }
          : job
      )
    );
  };

  // Stats calculation
  const stats = {
    totalRequests: incomingRequests.length + activeJobs.length,
    pendingRequests: incomingRequests.length,
    inProgress: activeJobs.length,
    completedToday: 5, // Mock data
    revenue: earningsSummary.thisMonth,
    customers: 18,
  };

  return (
    <DashboardLayout role="provider" userName="AutoCare Pro" userEmail="contact@autocare.com">
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Provider Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your service requests and appointments</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatCard
            title="Pending Requests"
            value={stats.pendingRequests}
            icon={Clock}
            color="warning"
          />
          <StatCard
            title="Active Jobs"
            value={stats.inProgress}
            icon={Wrench}
            color="primary"
          />
          <StatCard
            title="Completed Today"
            value={stats.completedToday}
            icon={CheckCircle}
            color="success"
          />
          <StatCard
            title="Monthly Revenue"
            value={formatCurrency(stats.revenue)}
            icon={DollarSign}
            color="success"
          />
          <StatCard
            title="Active Customers"
            value={stats.customers}
            icon={Users}
            color="primary"
          />
          <StatCard
            title="Total Requests"
            value={stats.totalRequests}
            icon={Wrench}
            color="primary"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Incoming Requests & Active Jobs */}
          <div className="lg:col-span-2 space-y-6">
            {/* Incoming Requests */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Incoming Requests</h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {incomingRequests.length} new request{incomingRequests.length !== 1 ? 's' : ''} waiting
                    </p>
                  </div>
                  {incomingRequests.length > 0 && (
                    <Badge variant="status" type="pending">
                      {incomingRequests.length}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardBody>
                {incomingRequests.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Clock className="mx-auto mb-2 text-gray-400" size={32} />
                    <p className="text-sm">No incoming requests</p>
                    <p className="text-xs text-gray-400 mt-1">New requests will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {incomingRequests.map((request) => (
                      <div
                        key={request.id}
                        className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all duration-200"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold text-gray-900">{request.service}</h3>
                              <Badge variant="priority" type={request.priority} />
                            </div>
                            <div className="space-y-1 text-sm text-gray-600">
                              <div className="flex items-center gap-2">
                                <Users size={14} className="text-gray-400" />
                                <span>{request.customer}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Car size={14} className="text-gray-400" />
                                <span>{request.vehicle} ({request.licensePlate})</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin size={14} className="text-gray-400" />
                                <span className="truncate">{request.location}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar size={14} className="text-gray-400" />
                                <span>
                                  {formatDate(request.scheduledDate)} at {request.scheduledTime}
                                </span>
                              </div>
                            </div>
                            {request.notes && (
                              <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
                                <strong>Note:</strong> {request.notes}
                              </div>
                            )}
                          </div>
                          <div className="text-right ml-4">
                            <p className="font-bold text-lg text-primary-600">
                              {formatCurrency(request.estimatedCost)}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              Requested {formatDateTime(request.requestedAt)}
                            </p>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2 pt-3 border-t border-gray-200 mt-3">
                          <Button
                            onClick={() => handleAcceptRequest(request.id)}
                            className="flex-1 bg-success-600 hover:bg-success-700"
                            size="sm"
                          >
                            <Check size={16} className="mr-2" />
                            Accept
                          </Button>
                          <Button
                            onClick={() => handleRejectRequest(request.id)}
                            variant="outline"
                            className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                            size="sm"
                          >
                            <X size={16} className="mr-2" />
                            Reject
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.location.href = `tel:${request.customerPhone}`}
                            title="Call customer"
                          >
                            <Phone size={16} />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.location.href = `mailto:${request.customerEmail}`}
                            title="Email customer"
                          >
                            <Mail size={16} />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>

            {/* Active Jobs */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Active Jobs</h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {activeJobs.length} job{activeJobs.length !== 1 ? 's' : ''} in progress
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardBody>
                {activeJobs.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Wrench className="mx-auto mb-2 text-gray-400" size={32} />
                    <p className="text-sm">No active jobs</p>
                    <p className="text-xs text-gray-400 mt-1">Accepted requests will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {activeJobs.map((job) => (
                      <div
                        key={job.id}
                        className="p-4 border border-primary-200 rounded-lg bg-primary-50/30"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold text-gray-900">{job.service}</h3>
                              <Badge variant="status" type={job.status} />
                            </div>
                            <div className="space-y-1 text-sm text-gray-600">
                              <div className="flex items-center gap-2">
                                <Users size={14} className="text-gray-400" />
                                <span>{job.customer}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Car size={14} className="text-gray-400" />
                                <span>{job.vehicle} ({job.licensePlate})</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin size={14} className="text-gray-400" />
                                <span className="truncate">{job.location}</span>
                              </div>
                            </div>
                            {job.currentStep && (
                              <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-xs text-blue-800">
                                <strong>Current Step:</strong> {job.currentStep}
                              </div>
                            )}
                          </div>
                          <div className="text-right ml-4">
                            <p className="font-bold text-lg text-primary-600">
                              {formatCurrency(job.estimatedCost)}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              Started {formatDateTime(job.startedAt)}
                            </p>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-medium text-gray-700">Progress</span>
                            <span className="text-xs text-gray-600">{job.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${job.progress}%` }}
                            />
                          </div>
                        </div>

                        {/* Status Update Buttons */}
                        <div className="flex items-center gap-2 pt-3 border-t border-gray-200 mt-3">
                          <Button
                            onClick={() => handleStatusUpdate(job.id, 'completed')}
                            className="flex-1 bg-success-600 hover:bg-success-700"
                            size="sm"
                            disabled={job.status === 'completed'}
                          >
                            <CheckCircle size={16} className="mr-2" />
                            Mark Complete
                          </Button>
                          <Button
                            onClick={() => {
                              const newProgress = Math.min(100, job.progress + 25);
                              handleProgressUpdate(job.id, newProgress, 'Progress updated');
                            }}
                            variant="outline"
                            size="sm"
                            disabled={job.progress >= 100}
                          >
                            Update Progress
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => alert('Chat with customer')}
                            title="Chat with customer"
                          >
                            <MessageCircle size={16} />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>
          </div>

          {/* Right Sidebar - Earnings Summary */}
          <div className="space-y-6">
            {/* Earnings Summary */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Earnings Summary</h2>
                  <TrendingUp className="text-success-600" size={20} />
                </div>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  <div className="p-3 bg-primary-50 rounded-lg border border-primary-200">
                    <p className="text-xs text-gray-600 mb-1">Today</p>
                    <p className="text-2xl font-bold text-primary-600">
                      {formatCurrency(earningsSummary.today)}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">This Week</span>
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(earningsSummary.thisWeek)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">This Month</span>
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(earningsSummary.thisMonth)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Last Month</span>
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(earningsSummary.lastMonth)}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Pending</span>
                        <span className="font-semibold text-warning-600">
                          {formatCurrency(earningsSummary.pending)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Payments awaiting completion
                      </p>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => alert('View schedule')}
                  >
                    <Calendar size={20} className="mr-2" />
                    View Schedule
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => alert('View analytics')}
                  >
                    <TrendingUp size={20} className="mr-2" />
                    View Analytics
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => alert('View customers')}
                  >
                    <Users size={20} className="mr-2" />
                    View Customers
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => alert('Service history')}
                  >
                    <CheckCircle size={20} className="mr-2" />
                    Service History
                  </Button>
                </div>
              </CardBody>
            </Card>

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-gray-900">Performance</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600">Acceptance Rate</span>
                      <span className="text-sm font-semibold text-gray-900">92%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-success-600 h-2 rounded-full" style={{ width: '92%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600">On-Time Rate</span>
                      <span className="text-sm font-semibold text-gray-900">88%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-primary-600 h-2 rounded-full" style={{ width: '88%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600">Customer Rating</span>
                      <span className="text-sm font-semibold text-gray-900">4.8/5.0</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '96%' }} />
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProviderDashboard;
