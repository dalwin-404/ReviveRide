import React, { useState, useMemo } from 'react';
import {
  Wrench,
  Calendar,
  CheckCircle,
  DollarSign,
  Search,
  Download,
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

/**
 * Service History page
 * Customer page for viewing completed service history
 */
const ServiceHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('all');

  // Mock service history data
  const [serviceHistory, setServiceHistory] = useState([
    {
      id: 'SR003',
      service: 'Brake Inspection',
      vehicle: 'Toyota Camry 2020',
      provider: 'AutoCare Pro',
      completedDate: '2024-01-15',
      cost: 89.99,
      status: 'completed',
      invoice: 'INV-001',
    },
    {
      id: 'SR004',
      service: 'Battery Replacement',
      vehicle: 'Honda Civic 2019',
      provider: 'Elite Auto Service',
      completedDate: '2024-01-10',
      cost: 149.99,
      status: 'completed',
      invoice: 'INV-002',
    },
    {
      id: 'SR005',
      service: 'Oil Change',
      vehicle: 'Toyota Camry 2020',
      provider: 'AutoCare Pro',
      completedDate: '2024-01-05',
      cost: 45.99,
      status: 'completed',
      invoice: 'INV-003',
    },
    {
      id: 'SR006',
      service: 'Tire Rotation',
      vehicle: 'Honda Civic 2019',
      provider: 'QuickFix Auto',
      completedDate: '2023-12-20',
      cost: 29.99,
      status: 'completed',
      invoice: 'INV-004',
    },
    {
      id: 'SR007',
      service: 'AC Repair',
      vehicle: 'Toyota Camry 2020',
      provider: 'AC Cool Auto',
      completedDate: '2023-12-10',
      cost: 250.00,
      status: 'completed',
      invoice: 'INV-005',
    },
  ]);

  // Filter history
  const filteredHistory = useMemo(() => {
    return serviceHistory.filter((service) => {
      const matchesSearch =
        service.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.provider.toLowerCase().includes(searchTerm.toLowerCase());

      // Date filter logic (simplified)
      const matchesDate = dateFilter === 'all' || true; // Add date filtering logic if needed

      return matchesSearch && matchesDate;
    });
  }, [serviceHistory, searchTerm, dateFilter]);

  // Calculate totals
  const totalSpent = serviceHistory.reduce((sum, s) => sum + s.cost, 0);
  const totalServices = serviceHistory.length;

  // Table columns
  const columns = [
    { key: 'service', label: 'Service' },
    { key: 'vehicle', label: 'Vehicle' },
    { key: 'provider', label: 'Provider' },
    { key: 'date', label: 'Completed Date' },
    { key: 'cost', label: 'Cost' },
    { key: 'invoice', label: 'Invoice' },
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
        <div className="flex items-center gap-1 text-sm text-gray-900">
          <Calendar size={14} className="text-gray-400" aria-hidden="true" />
          {formatDate(service.completedDate)}
        </div>
      </td>
      <td className="py-4 px-4">
        <span className="font-semibold text-gray-900">{formatCurrency(service.cost)}</span>
      </td>
      <td className="py-4 px-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 font-mono">{service.invoice}</span>
          <Button variant="outline" size="sm">
            <Download size={14} />
          </Button>
        </div>
      </td>
    </>
  );

  return (
    <DashboardLayout role="customer" userName="John Smith" userEmail="john.smith@email.com">
      <div className="space-y-6">
        <PageHeader
          title="Service History"
          description="View your completed service history and invoices"
        />

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Services</p>
                  <p className="text-2xl font-bold text-gray-900">{totalServices}</p>
                </div>
                <Wrench className="text-primary-600" size={32} />
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Spent</p>
                  <p className="text-2xl font-bold text-success-600">
                    {formatCurrency(totalSpent)}
                  </p>
                </div>
                <DollarSign className="text-success-600" size={32} />
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">This Month</p>
                  <p className="text-2xl font-bold text-primary-600">
                    {formatCurrency(serviceHistory.filter(s => {
                      const serviceDate = new Date(s.completedDate);
                      const now = new Date();
                      return serviceDate.getMonth() === now.getMonth() &&
                             serviceDate.getFullYear() === now.getFullYear();
                    }).reduce((sum, s) => sum + s.cost, 0))}
                  </p>
                </div>
                <Calendar className="text-primary-600" size={32} />
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-success-600">
                    {serviceHistory.filter(s => s.status === 'completed').length}
                  </p>
                </div>
                <CheckCircle className="text-success-600" size={32} />
              </div>
            </CardBody>
          </Card>
        </div>

        <FilterBar>
          <SearchBar
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by service, vehicle, provider, or ID..."
          />
          <FilterSelect
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Time' },
              { value: 'month', label: 'This Month' },
              { value: 'year', label: 'This Year' },
            ]}
          />
        </FilterBar>

        <DataTable
          title="Service History"
          count={filteredHistory.length}
          columns={columns}
          data={filteredHistory}
          renderRow={renderRow}
          emptyMessage="No service history found"
          emptyDescription="Completed services will appear here"
        />
      </div>
    </DashboardLayout>
  );
};

export default ServiceHistory;

