import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Wrench,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  Filter,
  Eye,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import SearchBar from '../../components/common/SearchBar';
import FilterBar, { FilterSelect } from '../../components/common/FilterBar';
import DataTable from '../../components/common/DataTable';
import Card, { CardHeader, CardBody } from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { useNavigate } from 'react-router-dom';

/**
 * My Services page
 * Customer page for viewing all their service bookings
 */
const MyServices = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock service data for customer
  const [services, setServices] = useState([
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
      provider: 'QuickFix Auto',
      scheduledDate: '2024-01-22',
      scheduledTime: '2:00 PM',
      status: 'pending',
      estimatedCost: 29.99,
      priority: 'normal',
    },
    {
      id: 'SR003',
      service: 'Brake Inspection',
      vehicle: 'Toyota Camry 2020',
      provider: 'AutoCare Pro',
      scheduledDate: '2024-01-15',
      scheduledTime: '11:00 AM',
      status: 'completed',
      estimatedCost: 89.99,
      priority: 'normal',
      completedDate: '2024-01-15',
    },
    {
      id: 'SR004',
      service: 'Battery Replacement',
      vehicle: 'Honda Civic 2019',
      provider: 'Elite Auto Service',
      scheduledDate: '2024-01-10',
      scheduledTime: '9:00 AM',
      status: 'completed',
      estimatedCost: 149.99,
      priority: 'urgent',
      completedDate: '2024-01-10',
    },
    {
      id: 'SR005',
      service: 'AC Repair',
      vehicle: 'Toyota Camry 2020',
      provider: 'AC Cool Auto',
      scheduledDate: '2024-01-25',
      scheduledTime: '3:00 PM',
      status: 'pending',
      estimatedCost: 250.00,
      priority: 'high',
    },
  ]);

  // Filter services
  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesSearch =
        service.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.provider.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || service.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [services, searchTerm, statusFilter]);

  // Get status badge type
  const getStatusType = (status) => {
    const statusMap = {
      confirmed: 'in-progress',
      pending: 'pending',
      completed: 'completed',
      cancelled: 'cancelled',
    };
    return statusMap[status] || 'pending';
  };

  // Table columns
  const columns = [
    { key: 'service', label: 'Service' },
    { key: 'vehicle', label: 'Vehicle' },
    { key: 'provider', label: 'Provider' },
    { key: 'date', label: 'Date & Time' },
    { key: 'cost', label: 'Cost' },
    { key: 'status', label: 'Status' },
    { key: 'actions', label: 'Actions' },
  ];

  // Render table row
  const renderRow = (service) => (
    <>
      <td className="py-4 px-4">
        <div>
          <p className="font-medium text-gray-900">{service.service}</p>
          <p className="text-xs text-gray-500 font-mono">{service.id}</p>
        </div>
      </td>
      <td className="py-4 px-4">
        <span className="text-sm text-gray-900">{service.vehicle}</span>
      </td>
      <td className="py-4 px-4">
        <span className="text-sm text-gray-600">{service.provider}</span>
      </td>
      <td className="py-4 px-4">
        <div className="text-sm">
          <div className="flex items-center gap-1 text-gray-900">
            <Calendar size={14} className="text-gray-400" aria-hidden="true" />
            {formatDate(service.scheduledDate)}
          </div>
          <div className="flex items-center gap-1 text-gray-600 mt-1">
            <Clock size={14} className="text-gray-400" aria-hidden="true" />
            {service.scheduledTime}
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <span className="font-semibold text-gray-900">
          {formatCurrency(service.estimatedCost)}
        </span>
      </td>
      <td className="py-4 px-4">
        <Badge variant="status" type={getStatusType(service.status)}>
          {service.status}
        </Badge>
      </td>
      <td className="py-4 px-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(`/dashboard/customer/track-service/${service.id}`)}
        >
          <Eye size={16} className="mr-1" />
          View
        </Button>
      </td>
    </>
  );

  return (
    <DashboardLayout role="customer" userName="John Smith" userEmail="john.smith@email.com">
      <div className="space-y-6">
        <PageHeader
          title="My Services"
          description="View and manage all your service bookings"
          actions={
            <Link to="/dashboard/customer/book-service">
              <Button>
                <Wrench size={16} className="mr-2" />
                Book New Service
              </Button>
            </Link>
          }
        />

        <FilterBar>
          <SearchBar
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by service, vehicle, provider, or ID..."
          />
          <FilterSelect
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'pending', label: 'Pending' },
              { value: 'confirmed', label: 'Confirmed' },
              { value: 'completed', label: 'Completed' },
              { value: 'cancelled', label: 'Cancelled' },
            ]}
          />
        </FilterBar>

        <DataTable
          title="Service Bookings"
          count={filteredServices.length}
          columns={columns}
          data={filteredServices}
          renderRow={renderRow}
          emptyMessage="No services found"
          emptyDescription="Book your first service to get started"
        />
      </div>
    </DashboardLayout>
  );
};

export default MyServices;

