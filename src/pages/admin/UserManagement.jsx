import React, { useState, useMemo } from 'react';
import {
  Users,
  Edit,
  Trash2,
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  XCircle,
  UserPlus,
  Download,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import SearchBar from '../../components/common/SearchBar';
import FilterBar, { FilterSelect } from '../../components/common/FilterBar';
import StatsGrid from '../../components/common/StatsGrid';
import DataTable from '../../components/common/DataTable';
import ActionButtons from '../../components/common/ActionButtons';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { formatDate, getInitials } from '../../utils/helpers';

/**
 * User Management page
 * Admin page for managing all users (customers, providers, admins)
 */
const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock user data
  const [users, setUsers] = useState([
    {
      id: 'U001',
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1 (555) 123-4567',
      role: 'customer',
      status: 'active',
      registeredDate: '2023-01-15',
      lastActive: '2024-01-21T10:30:00Z',
      totalBookings: 12,
      totalSpent: 1250.00,
    },
    {
      id: 'U002',
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 234-5678',
      role: 'customer',
      status: 'active',
      registeredDate: '2023-02-20',
      lastActive: '2024-01-21T14:15:00Z',
      totalBookings: 8,
      totalSpent: 890.00,
    },
    {
      id: 'U003',
      name: 'AutoCare Pro',
      email: 'contact@autocarepro.com',
      phone: '+1 (555) 345-6789',
      role: 'provider',
      status: 'active',
      registeredDate: '2022-06-10',
      lastActive: '2024-01-21T16:00:00Z',
      totalBookings: 245,
      totalEarnings: 24500.00,
    },
    {
      id: 'U004',
      name: 'QuickFix Auto',
      email: 'info@quickfixauto.com',
      phone: '+1 (555) 456-7890',
      role: 'provider',
      status: 'active',
      registeredDate: '2023-03-15',
      lastActive: '2024-01-21T15:30:00Z',
      totalBookings: 180,
      totalEarnings: 18900.00,
    },
    {
      id: 'U005',
      name: 'Admin User',
      email: 'admin@reviveride.com',
      phone: '+1 (555) 999-0000',
      role: 'admin',
      status: 'active',
      registeredDate: '2022-01-01',
      lastActive: '2024-01-21T17:00:00Z',
      totalBookings: 0,
      totalSpent: 0,
    },
    {
      id: 'U006',
      name: 'Michael Brown',
      email: 'm.brown@email.com',
      phone: '+1 (555) 567-8901',
      role: 'customer',
      status: 'inactive',
      registeredDate: '2023-05-10',
      lastActive: '2023-12-15T10:00:00Z',
      totalBookings: 3,
      totalSpent: 250.00,
    },
    {
      id: 'U007',
      name: 'Elite Auto Service',
      email: 'contact@eliteauto.com',
      phone: '+1 (555) 678-9012',
      role: 'provider',
      status: 'active',
      registeredDate: '2023-01-25',
      lastActive: '2024-01-21T13:45:00Z',
      totalBookings: 320,
      totalEarnings: 32000.00,
    },
    {
      id: 'U008',
      name: 'Emily Davis',
      email: 'emily.d@email.com',
      phone: '+1 (555) 789-0123',
      role: 'customer',
      status: 'active',
      registeredDate: '2023-08-05',
      lastActive: '2024-01-21T11:20:00Z',
      totalBookings: 15,
      totalSpent: 1890.00,
    },
  ]);

  // Memoized filtered users
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchTerm, roleFilter, statusFilter]);

  // Memoized stats
  const stats = useMemo(() => [
    {
      key: 'total',
      label: 'Total Users',
      value: users.length,
      icon: Users,
      iconColor: 'text-primary-600',
    },
    {
      key: 'active',
      label: 'Active Users',
      value: users.filter((u) => u.status === 'active').length,
      icon: CheckCircle,
      iconColor: 'text-success-600',
      valueColor: 'text-success-600',
    },
    {
      key: 'customers',
      label: 'Customers',
      value: users.filter((u) => u.role === 'customer').length,
      icon: Users,
      iconColor: 'text-primary-600',
      valueColor: 'text-primary-600',
    },
    {
      key: 'providers',
      label: 'Providers',
      value: users.filter((u) => u.role === 'provider').length,
      icon: Users,
      iconColor: 'text-primary-600',
      valueColor: 'text-primary-600',
    },
  ], [users]);

  // Handle status toggle
  const handleToggleStatus = (userId) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId
          ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
          : user
      )
    );
  };

  // Handle delete user
  const handleDelete = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers((prev) => prev.filter((user) => user.id !== userId));
    }
  };

  // Get role badge type
  const getRoleBadgeType = (role) => {
    const roleMap = {
      customer: 'normal',
      provider: 'high',
      admin: 'urgent',
    };
    return roleMap[role] || 'normal';
  };

  // Table columns
  const columns = [
    { key: 'user', label: 'User' },
    { key: 'contact', label: 'Contact' },
    { key: 'role', label: 'Role' },
    { key: 'status', label: 'Status' },
    { key: 'registered', label: 'Registered' },
    { key: 'activity', label: 'Activity' },
    { key: 'actions', label: 'Actions' },
  ];

  // Render table row
  const renderRow = (user) => (
    <>
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-primary-600 font-semibold text-sm">
              {getInitials(user.name)}
            </span>
          </div>
          <div>
            <p className="font-medium text-gray-900">{user.name}</p>
            <p className="text-xs text-gray-500 font-mono">{user.id}</p>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Mail size={14} className="text-gray-400" aria-hidden="true" />
            <span>{user.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Phone size={14} className="text-gray-400" aria-hidden="true" />
            <span>{user.phone}</span>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <Badge variant="priority" type={getRoleBadgeType(user.role)}>
          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
        </Badge>
      </td>
      <td className="py-4 px-4">
        <Badge variant="status" type={user.status === 'active' ? 'completed' : 'cancelled'}>
          {user.status}
        </Badge>
      </td>
      <td className="py-4 px-4">
        <div className="text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar size={14} className="text-gray-400" aria-hidden="true" />
            {formatDate(user.registeredDate)}
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="text-sm">
          <p className="text-gray-900">
            {user.role === 'customer' ? `${user.totalBookings} bookings` : `${user.totalBookings} services`}
          </p>
          <p className="text-xs text-gray-500">Last active: {formatDate(user.lastActive)}</p>
        </div>
      </td>
      <td className="py-4 px-4">
        <ActionButtons
          actions={[
            {
              key: 'toggle',
              icon: user.status === 'active' ? XCircle : CheckCircle,
              onClick: () => handleToggleStatus(user.id),
              title: user.status === 'active' ? 'Deactivate' : 'Activate',
            },
            {
              key: 'edit',
              icon: Edit,
              onClick: () => alert(`Edit user ${user.id}`),
              title: 'Edit',
            },
            {
              key: 'delete',
              icon: Trash2,
              onClick: () => handleDelete(user.id),
              className: 'text-red-600 border-red-300 hover:bg-red-50',
              title: 'Delete',
            },
          ]}
        />
      </td>
    </>
  );

  return (
    <DashboardLayout role="admin" userName="Admin User" userEmail="admin@reviveride.com">
      <div className="space-y-6">
        <PageHeader
          title="User Management"
          description="Manage all users, customers, and providers"
          actions={
            <>
              <Button variant="outline" size="sm">
                <Download size={16} className="mr-2" />
                Export
              </Button>
              <Button size="sm">
                <UserPlus size={16} className="mr-2" />
                Add User
              </Button>
            </>
          }
        />

        <StatsGrid stats={stats} columns={4} />

        <FilterBar>
          <SearchBar
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, phone, or ID..."
          />
          <FilterSelect
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Roles' },
              { value: 'customer', label: 'Customer' },
              { value: 'provider', label: 'Provider' },
              { value: 'admin', label: 'Admin' },
            ]}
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
          title="Users"
          count={filteredUsers.length}
          columns={columns}
          data={filteredUsers}
          renderRow={renderRow}
          emptyMessage="No users found"
          emptyDescription="Try adjusting your search or filters"
        />
      </div>
    </DashboardLayout>
  );
};

export default UserManagement;
