import React, { useState } from 'react';
import {
  Wrench,
  Search,
  Plus,
  Edit,
  Trash2,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  Filter,
  Download,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import Card, { CardHeader, CardBody } from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Input from '../../components/Input';
import Select from '../../components/Select';
import { formatCurrency } from '../../utils/helpers';

/**
 * Service Management page
 * Admin page for managing all services offered by providers
 */
const ServiceManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [providerFilter, setProviderFilter] = useState('all');

  // Mock service data
  const [services, setServices] = useState([
    {
      id: 'SVC001',
      name: 'Oil Change',
      provider: 'AutoCare Pro',
      providerId: 'U003',
      category: 'Maintenance',
      description: 'Full synthetic oil change with filter replacement',
      basePrice: 49.99,
      duration: 30,
      status: 'active',
      totalBookings: 245,
      totalRevenue: 12250.00,
    },
    {
      id: 'SVC002',
      name: 'Brake Inspection & Repair',
      provider: 'QuickFix Auto',
      providerId: 'U004',
      category: 'Repair',
      description: 'Complete brake system inspection and repair service',
      basePrice: 150.00,
      duration: 60,
      status: 'active',
      totalBookings: 180,
      totalRevenue: 27000.00,
    },
    {
      id: 'SVC003',
      name: 'Tire Rotation',
      provider: 'AutoCare Pro',
      providerId: 'U003',
      category: 'Maintenance',
      description: 'Rotate all four tires for even wear',
      basePrice: 29.99,
      duration: 20,
      status: 'active',
      totalBookings: 320,
      totalRevenue: 9596.80,
    },
    {
      id: 'SVC004',
      name: 'Battery Replacement',
      provider: 'Elite Auto Service',
      providerId: 'U007',
      category: 'Repair',
      description: 'Remove old battery and install new one',
      basePrice: 199.99,
      duration: 30,
      status: 'active',
      totalBookings: 95,
      totalRevenue: 18999.05,
    },
    {
      id: 'SVC005',
      name: 'AC System Repair',
      provider: 'QuickFix Auto',
      providerId: 'U004',
      category: 'Repair',
      description: 'Diagnose and repair air conditioning issues',
      basePrice: 450.00,
      duration: 120,
      status: 'active',
      totalBookings: 45,
      totalRevenue: 20250.00,
    },
    {
      id: 'SVC006',
      name: 'Full Service & Inspection',
      provider: 'AutoCare Pro',
      providerId: 'U003',
      category: 'Inspection',
      description: 'Comprehensive vehicle inspection and service',
      basePrice: 299.99,
      duration: 90,
      status: 'active',
      totalBookings: 120,
      totalRevenue: 35998.80,
    },
    {
      id: 'SVC007',
      name: 'Tire Replacement',
      provider: 'Elite Auto Service',
      providerId: 'U007',
      category: 'Repair',
      description: 'Replace worn or damaged tires',
      basePrice: 320.00,
      duration: 45,
      status: 'inactive',
      totalBookings: 65,
      totalRevenue: 20800.00,
    },
  ]);

  // Get unique providers and categories
  const providers = [...new Set(services.map((s) => s.provider))];
  const categories = [...new Set(services.map((s) => s.category))];

  // Filter services
  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = categoryFilter === 'all' || service.category === categoryFilter;
    const matchesProvider = providerFilter === 'all' || service.provider === providerFilter;

    return matchesSearch && matchesCategory && matchesProvider;
  });

  // Handle status toggle
  const handleToggleStatus = (serviceId) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === serviceId
          ? { ...service, status: service.status === 'active' ? 'inactive' : 'active' }
          : service
      )
    );
  };

  // Handle delete service
  const handleDelete = (serviceId) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      setServices((prev) => prev.filter((service) => service.id !== serviceId));
    }
  };

  return (
    <DashboardLayout role="admin" userName="Admin User" userEmail="admin@reviveride.com">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Service Management</h1>
            <p className="text-gray-600 mt-1">Manage all services offered by providers</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download size={16} className="mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus size={16} className="mr-2" />
              Add Service
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Services</p>
                  <p className="text-2xl font-bold text-gray-900">{services.length}</p>
                </div>
                <Wrench className="text-primary-600" size={32} />
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Services</p>
                  <p className="text-2xl font-bold text-success-600">
                    {services.filter((s) => s.status === 'active').length}
                  </p>
                </div>
                <CheckCircle className="text-success-600" size={32} />
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Bookings</p>
                  <p className="text-2xl font-bold text-primary-600">
                    {services.reduce((sum, s) => sum + s.totalBookings, 0)}
                  </p>
                </div>
                <Clock className="text-primary-600" size={32} />
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-success-600">
                    {formatCurrency(services.reduce((sum, s) => sum + s.totalRevenue, 0))}
                  </p>
                </div>
                <DollarSign className="text-success-600" size={32} />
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
                  placeholder="Search services..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                options={[
                  { value: 'all', label: 'All Categories' },
                  ...categories.map((cat) => ({ value: cat, label: cat })),
                ]}
                className="sm:w-48"
              />
              <Select
                value={providerFilter}
                onChange={(e) => setProviderFilter(e.target.value)}
                options={[
                  { value: 'all', label: 'All Providers' },
                  ...providers.map((prov) => ({ value: prov, label: prov })),
                ]}
                className="sm:w-48"
              />
            </div>
          </CardBody>
        </Card>

        {/* Services Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Services ({filteredServices.length})
              </h2>
            </div>
          </CardHeader>
          <CardBody>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Service</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Provider</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Category</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Price</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Duration</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Bookings</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Revenue</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredServices.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="text-center py-12 text-gray-500">
                        No services found
                      </td>
                    </tr>
                  ) : (
                    filteredServices.map((service) => (
                      <tr
                        key={service.id}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{service.name}</p>
                            <p className="text-xs text-gray-500 font-mono">{service.id}</p>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-1">{service.description}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-sm text-gray-900">{service.provider}</span>
                        </td>
                        <td className="py-4 px-4">
                          <Badge variant="priority" type="normal">{service.category}</Badge>
                        </td>
                        <td className="py-4 px-4">
                          <span className="font-semibold text-gray-900">
                            {formatCurrency(service.basePrice)}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <Clock size={14} />
                            <span>{service.duration} min</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-sm text-gray-900">{service.totalBookings}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="font-semibold text-success-600">
                            {formatCurrency(service.totalRevenue)}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <Badge
                            variant="status"
                            type={service.status === 'active' ? 'completed' : 'cancelled'}
                          >
                            {service.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleToggleStatus(service.id)}
                              title={service.status === 'active' ? 'Deactivate' : 'Activate'}
                            >
                              {service.status === 'active' ? (
                                <XCircle size={16} />
                              ) : (
                                <CheckCircle size={16} />
                              )}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => alert(`Edit service ${service.id}`)}
                              title="Edit"
                            >
                              <Edit size={16} />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDelete(service.id)}
                              className="text-red-600 border-red-300 hover:bg-red-50"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </Button>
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

export default ServiceManagement;

