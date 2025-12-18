import React, { useState, useMemo } from 'react';
import {
  Users,
  Mail,
  Phone,
  Car,
  Calendar,
  DollarSign,
  Search,
  Eye,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import SearchBar from '../../components/common/SearchBar';
import FilterBar, { FilterSelect } from '../../components/common/FilterBar';
import StatsGrid from '../../components/common/StatsGrid';
import DataTable from '../../components/common/DataTable';
import Card, { CardBody } from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import { formatCurrency, formatDate, getInitials } from '../../utils/helpers';

/**
 * Provider Customers page
 * View all customers who have used the provider's services
 */
const ProviderCustomers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortFilter, setSortFilter] = useState('all');

  // Mock customer data for provider
  const [customers, setCustomers] = useState([
    {
      id: 'C001',
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1 (555) 123-4567',
      totalServices: 8,
      totalSpent: 1250.00,
      lastService: '2024-01-15',
      vehicles: ['Toyota Camry 2020', 'Honda Civic 2019'],
      status: 'active',
    },
    {
      id: 'C002',
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 234-5678',
      totalServices: 5,
      totalSpent: 890.00,
      lastService: '2024-01-10',
      vehicles: ['Honda Civic 2019'],
      status: 'active',
    },
    {
      id: 'C003',
      name: 'Michael Brown',
      email: 'm.brown@email.com',
      phone: '+1 (555) 345-6789',
      totalServices: 12,
      totalSpent: 2100.00,
      lastService: '2024-01-20',
      vehicles: ['Ford F-150 2021'],
      status: 'active',
    },
    {
      id: 'C004',
      name: 'Emily Davis',
      email: 'emily.davis@email.com',
      phone: '+1 (555) 456-7890',
      totalServices: 3,
      totalSpent: 750.00,
      lastService: '2023-12-20',
      vehicles: ['BMW 3 Series 2020'],
      status: 'active',
    },
    {
      id: 'C005',
      name: 'David Wilson',
      email: 'd.wilson@email.com',
      phone: '+1 (555) 567-8901',
      totalServices: 6,
      totalSpent: 1100.00,
      lastService: '2024-01-18',
      vehicles: ['Chevrolet Silverado 2020'],
      status: 'active',
    },
  ]);

  // Filter customers
  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.id.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesSearch;
    });
  }, [customers, searchTerm]);

  // Memoized stats
  const stats = useMemo(() => [
    {
      key: 'total',
      label: 'Total Customers',
      value: customers.length,
      icon: Users,
      iconColor: 'text-primary-600',
    },
    {
      key: 'active',
      label: 'Active Customers',
      value: customers.filter(c => c.status === 'active').length,
      icon: Users,
      iconColor: 'text-success-600',
      valueColor: 'text-success-600',
    },
    {
      key: 'totalServices',
      label: 'Total Services',
      value: customers.reduce((sum, c) => sum + c.totalServices, 0),
      icon: Car,
      iconColor: 'text-primary-600',
    },
    {
      key: 'totalRevenue',
      label: 'Total Revenue',
      value: formatCurrency(customers.reduce((sum, c) => sum + c.totalSpent, 0)),
      icon: DollarSign,
      iconColor: 'text-success-600',
      valueColor: 'text-success-600',
    },
  ], [customers]);

  // Table columns
  const columns = [
    { key: 'customer', label: 'Customer' },
    { key: 'contact', label: 'Contact' },
    { key: 'vehicles', label: 'Vehicles' },
    { key: 'services', label: 'Services' },
    { key: 'totalSpent', label: 'Total Spent' },
    { key: 'lastService', label: 'Last Service' },
    { key: 'actions', label: 'Actions' },
  ];

  // Render table row
  const renderRow = (customer) => (
    <>
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-primary-600 font-semibold text-sm">
              {getInitials(customer.name)}
            </span>
          </div>
          <div>
            <p className="font-medium text-gray-900">{customer.name}</p>
            <p className="text-xs text-gray-500 font-mono">{customer.id}</p>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Mail size={14} className="text-gray-400" aria-hidden="true" />
            <span>{customer.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Phone size={14} className="text-gray-400" aria-hidden="true" />
            <span>{customer.phone}</span>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="text-sm">
          {customer.vehicles.map((vehicle, index) => (
            <div key={index} className="flex items-center gap-1 text-gray-900 mb-1">
              <Car size={14} className="text-gray-400" aria-hidden="true" />
              <span>{vehicle}</span>
            </div>
          ))}
        </div>
      </td>
      <td className="py-4 px-4">
        <span className="text-sm font-medium text-gray-900">{customer.totalServices}</span>
      </td>
      <td className="py-4 px-4">
        <span className="font-semibold text-gray-900">
          {formatCurrency(customer.totalSpent)}
        </span>
      </td>
      <td className="py-4 px-4">
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Calendar size={14} className="text-gray-400" aria-hidden="true" />
          {formatDate(customer.lastService)}
        </div>
      </td>
      <td className="py-4 px-4">
        <Button variant="outline" size="sm">
          <Eye size={16} className="mr-1" />
          View
        </Button>
      </td>
    </>
  );

  return (
    <DashboardLayout role="provider" userName="AutoCare Pro" userEmail="contact@autocarepro.com">
      <div className="space-y-6">
        <PageHeader
          title="My Customers"
          description="View all customers who have used your services"
        />

        <StatsGrid stats={stats} columns={4} />

        <FilterBar>
          <SearchBar
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, phone, or ID..."
          />
        </FilterBar>

        <DataTable
          title="Customers"
          count={filteredCustomers.length}
          columns={columns}
          data={filteredCustomers}
          renderRow={renderRow}
          emptyMessage="No customers found"
          emptyDescription="Customers will appear here after they book services with you"
        />
      </div>
    </DashboardLayout>
  );
};

export default ProviderCustomers;

