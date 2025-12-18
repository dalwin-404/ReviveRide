import React, { useState, useMemo } from 'react';
import {
  Users,
  Mail,
  Phone,
  MapPin,
  Calendar,
  DollarSign,
  Car,
  CheckCircle,
  XCircle,
  Search,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import SearchBar from '../../components/common/SearchBar';
import FilterBar, { FilterSelect } from '../../components/common/FilterBar';
import StatsGrid from '../../components/common/StatsGrid';
import DataTable from '../../components/common/DataTable';
import Card, { CardBody } from '../../components/Card';
import Badge from '../../components/Badge';
import { customers } from '../../data/mockData';
import { formatDate, formatCurrency, getInitials } from '../../utils/helpers';

/**
 * All Customers page
 * Admin page for managing all customers
 */
const AllCustomers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Filter customers
  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.address.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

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
      value: customers.filter((c) => c.status === 'active').length,
      icon: CheckCircle,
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
  ], []);

  // Table columns
  const columns = [
    { key: 'customer', label: 'Customer' },
    { key: 'contact', label: 'Contact' },
    { key: 'address', label: 'Address' },
    { key: 'joinDate', label: 'Member Since' },
    { key: 'services', label: 'Services' },
    { key: 'spent', label: 'Total Spent' },
    { key: 'status', label: 'Status' },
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
        <div className="flex items-start gap-2 text-sm text-gray-600 max-w-xs">
          <MapPin size={14} className="text-gray-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
          <span>{customer.address}</span>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar size={14} className="text-gray-400" aria-hidden="true" />
            {formatDate(customer.joinDate)}
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="text-sm">
          <p className="text-gray-900 font-medium">{customer.totalServices}</p>
          <p className="text-xs text-gray-500">{customer.vehicles.length} vehicle(s)</p>
        </div>
      </td>
      <td className="py-4 px-4">
        <span className="font-semibold text-gray-900">{formatCurrency(customer.totalSpent)}</span>
      </td>
      <td className="py-4 px-4">
        <Badge variant="status" type={customer.status === 'active' ? 'completed' : 'cancelled'}>
          {customer.status}
        </Badge>
      </td>
    </>
  );

  return (
    <DashboardLayout role="admin" userName="Admin User" userEmail="admin@reviveride.com">
      <div className="space-y-6">
        <PageHeader
          title="All Customers"
          description="Manage and view all registered customers"
        />

        <StatsGrid stats={stats} columns={4} />

        <FilterBar>
          <SearchBar
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, phone, ID, or address..."
          />
          <FilterSelect
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
            ]}
          />
        </FilterBar>

        <DataTable
          title="Customers"
          count={filteredCustomers.length}
          columns={columns}
          data={filteredCustomers}
          renderRow={renderRow}
          emptyMessage="No customers found"
          emptyDescription="Try adjusting your search or filters"
        />
      </div>
    </DashboardLayout>
  );
};

export default AllCustomers;

