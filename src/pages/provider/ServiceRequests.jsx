import React, { useState, useMemo } from 'react';
import {
  Wrench,
  Check,
  X,
  Clock,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Car,
  AlertCircle,
  Search,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import SearchBar from '../../components/common/SearchBar';
import FilterBar, { FilterSelect } from '../../components/common/FilterBar';
import StatsGrid from '../../components/common/StatsGrid';
import Card, { CardHeader, CardBody } from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import { formatCurrency, formatDate } from '../../utils/helpers';

/**
 * Provider Service Requests page
 * View and manage incoming service requests
 */
const ProviderServiceRequests = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock incoming requests
  const [requests, setRequests] = useState([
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
      status: 'pending',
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
      status: 'pending',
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
      status: 'accepted',
    },
    {
      id: 'SR004',
      customer: 'Emily Davis',
      customerPhone: '+1 (555) 456-7890',
      customerEmail: 'emily.davis@email.com',
      vehicle: 'BMW 3 Series 2020',
      licensePlate: 'GHI-3456',
      service: 'Full Service & Inspection',
      location: '321 Elm St, City, State 12345',
      scheduledDate: '2024-01-25',
      scheduledTime: '11:00 AM',
      estimatedCost: 299.99,
      priority: 'normal',
      notes: 'Annual service',
      requestedAt: '2024-01-19T10:00:00Z',
      status: 'accepted',
    },
  ]);

  // Filter requests
  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesSearch =
        request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.service.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, searchTerm, statusFilter]);

  // Handle accept/reject
  const handleAccept = (id) => {
    setRequests(requests.map(r => 
      r.id === id ? { ...r, status: 'accepted' } : r
    ));
    alert('Service request accepted!');
  };

  const handleReject = (id) => {
    if (window.confirm('Are you sure you want to reject this request?')) {
      setRequests(requests.map(r => 
        r.id === id ? { ...r, status: 'rejected' } : r
      ));
    }
  };

  // Memoized stats
  const stats = useMemo(() => [
    {
      key: 'pending',
      label: 'Pending Requests',
      value: requests.filter(r => r.status === 'pending').length,
      icon: Clock,
      iconColor: 'text-warning-600',
      valueColor: 'text-warning-600',
    },
    {
      key: 'accepted',
      label: 'Accepted',
      value: requests.filter(r => r.status === 'accepted').length,
      icon: Check,
      iconColor: 'text-success-600',
      valueColor: 'text-success-600',
    },
    {
      key: 'total',
      label: 'Total Requests',
      value: requests.length,
      icon: Wrench,
      iconColor: 'text-primary-600',
    },
    {
      key: 'revenue',
      label: 'Potential Revenue',
      value: formatCurrency(requests.filter(r => r.status !== 'rejected').reduce((sum, r) => sum + r.estimatedCost, 0)),
      icon: Calendar,
      iconColor: 'text-success-600',
      valueColor: 'text-success-600',
    },
  ], [requests]);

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
    <DashboardLayout role="provider" userName="AutoCare Pro" userEmail="contact@autocarepro.com">
      <div className="space-y-6">
        <PageHeader
          title="Service Requests"
          description="Manage incoming service requests from customers"
        />

        <StatsGrid stats={stats} columns={4} />

        <FilterBar>
          <SearchBar
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by customer, vehicle, service, or ID..."
          />
          <FilterSelect
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'pending', label: 'Pending' },
              { value: 'accepted', label: 'Accepted' },
              { value: 'rejected', label: 'Rejected' },
            ]}
          />
        </FilterBar>

        {/* Requests List */}
        <div className="grid grid-cols-1 gap-4">
          {filteredRequests.map((request) => (
            <Card key={request.id} hover>
              <CardBody>
                <div className="flex flex-col lg:flex-row gap-4">
                  {/* Left Section - Request Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{request.service}</h3>
                          <Badge variant="priority" type={getPriorityType(request.priority)}>
                            {request.priority}
                          </Badge>
                          <Badge variant="status" type={request.status === 'accepted' ? 'in-progress' : request.status === 'rejected' ? 'cancelled' : 'pending'}>
                            {request.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 font-mono mb-2">{request.id}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">
                          {formatCurrency(request.estimatedCost)}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Car size={16} className="text-gray-400" aria-hidden="true" />
                        <span>{request.vehicle}</span>
                        <span className="text-gray-400">({request.licensePlate})</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar size={16} className="text-gray-400" aria-hidden="true" />
                        <span>{formatDate(request.scheduledDate)}</span>
                        <Clock size={16} className="text-gray-400 ml-2" aria-hidden="true" />
                        <span>{request.scheduledTime}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin size={16} className="text-gray-400" aria-hidden="true" />
                        <span className="truncate">{request.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail size={16} className="text-gray-400" aria-hidden="true" />
                        <span className="truncate">{request.customerEmail}</span>
                      </div>
                    </div>

                    {request.notes && (
                      <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <div className="flex items-start gap-2">
                          <AlertCircle size={16} className="text-yellow-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                          <p className="text-sm text-yellow-800">{request.notes}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Section - Actions */}
                  <div className="lg:w-48 flex flex-col gap-2">
                    <div className="p-3 bg-gray-50 rounded-lg mb-2">
                      <p className="text-xs text-gray-600 mb-1">Customer</p>
                      <p className="font-semibold text-gray-900">{request.customer}</p>
                      <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                        <Phone size={12} />
                        {request.customerPhone}
                      </div>
                    </div>
                    {request.status === 'pending' && (
                      <div className="flex flex-col gap-2">
                        <Button
                          onClick={() => handleAccept(request.id)}
                          className="w-full"
                        >
                          <Check size={16} className="mr-2" />
                          Accept
                        </Button>
                        <Button
                          variant="danger"
                          onClick={() => handleReject(request.id)}
                          className="w-full"
                        >
                          <X size={16} className="mr-2" />
                          Reject
                        </Button>
                      </div>
                    )}
                    {request.status === 'accepted' && (
                      <Button variant="outline" className="w-full" disabled>
                        <Check size={16} className="mr-2" />
                        Accepted
                      </Button>
                    )}
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {filteredRequests.length === 0 && (
          <Card>
            <CardBody>
              <div className="text-center py-12 text-gray-500">
                <Wrench className="mx-auto mb-4 text-gray-400" size={48} />
                <p>No service requests found</p>
                <p className="text-sm mt-2">Try adjusting your search or filters</p>
              </div>
            </CardBody>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ProviderServiceRequests;

