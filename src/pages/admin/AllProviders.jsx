import React, { useState, useMemo } from 'react';
import {
  Wrench,
  Mail,
  Phone,
  MapPin,
  Calendar,
  DollarSign,
  Star,
  CheckCircle,
  XCircle,
  TrendingUp,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import SearchBar from '../../components/common/SearchBar';
import FilterBar, { FilterSelect } from '../../components/common/FilterBar';
import StatsGrid from '../../components/common/StatsGrid';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/Badge';
import { providers } from '../../data/mockData';
import { formatDate, formatCurrency, getInitials } from '../../utils/helpers';

/**
 * All Providers page
 * Admin page for managing all service providers
 */
const AllProviders = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Filter providers
  const filteredProviders = useMemo(() => {
    return providers.filter((provider) => {
      const matchesSearch =
        provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesStatus = statusFilter === 'all' || provider.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  // Memoized stats
  const stats = useMemo(() => [
    {
      key: 'total',
      label: 'Total Providers',
      value: providers.length,
      icon: Wrench,
      iconColor: 'text-primary-600',
    },
    {
      key: 'active',
      label: 'Active Providers',
      value: providers.filter((p) => p.status === 'active').length,
      icon: CheckCircle,
      iconColor: 'text-success-600',
      valueColor: 'text-success-600',
    },
    {
      key: 'totalBookings',
      label: 'Total Bookings',
      value: providers.reduce((sum, p) => sum + p.totalBookings, 0),
      icon: TrendingUp,
      iconColor: 'text-primary-600',
    },
    {
      key: 'totalEarnings',
      label: 'Total Earnings',
      value: formatCurrency(providers.reduce((sum, p) => sum + p.totalEarnings, 0)),
      icon: DollarSign,
      iconColor: 'text-success-600',
      valueColor: 'text-success-600',
    },
  ], []);

  // Table columns
  const columns = [
    { key: 'provider', label: 'Provider' },
    { key: 'contact', label: 'Contact' },
    { key: 'specialties', label: 'Specialties' },
    { key: 'services', label: 'Services Offered' },
    { key: 'performance', label: 'Performance' },
    { key: 'earnings', label: 'Total Earnings' },
    { key: 'status', label: 'Status' },
  ];

  // Render table row
  const renderRow = (provider) => (
    <>
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-primary-600 font-semibold text-sm">
              {getInitials(provider.name)}
            </span>
          </div>
          <div>
            <p className="font-medium text-gray-900">{provider.name}</p>
            <p className="text-xs text-gray-500 font-mono">{provider.id}</p>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Mail size={14} className="text-gray-400" aria-hidden="true" />
            <span>{provider.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Phone size={14} className="text-gray-400" aria-hidden="true" />
            <span>{provider.phone}</span>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="flex flex-wrap gap-1">
          {provider.specialties.map((specialty, index) => (
            <Badge key={index} variant="priority" type="normal" className="text-xs">
              {specialty}
            </Badge>
          ))}
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="text-sm text-gray-600 max-w-xs">
          <p className="line-clamp-2">{provider.servicesOffered.join(', ')}</p>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="text-sm">
          <div className="flex items-center gap-1 mb-1">
            <Star size={14} className="text-yellow-400 fill-yellow-400" aria-hidden="true" />
            <span className="font-medium text-gray-900">{provider.rating}</span>
          </div>
          <p className="text-xs text-gray-500">{provider.totalBookings} bookings</p>
        </div>
      </td>
      <td className="py-4 px-4">
        <span className="font-semibold text-gray-900">{formatCurrency(provider.totalEarnings)}</span>
      </td>
      <td className="py-4 px-4">
        <Badge variant="status" type={provider.status === 'active' ? 'completed' : 'cancelled'}>
          {provider.status}
        </Badge>
      </td>
    </>
  );

  return (
    <DashboardLayout role="admin" userName="Admin User" userEmail="admin@reviveride.com">
      <div className="space-y-6">
        <PageHeader
          title="All Providers"
          description="Manage and view all service providers"
        />

        <StatsGrid stats={stats} columns={4} />

        <FilterBar>
          <SearchBar
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, phone, specialties, or ID..."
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
          title="Providers"
          count={filteredProviders.length}
          columns={columns}
          data={filteredProviders}
          renderRow={renderRow}
          emptyMessage="No providers found"
          emptyDescription="Try adjusting your search or filters"
        />
      </div>
    </DashboardLayout>
  );
};

export default AllProviders;

