import React, { useState, useMemo } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Car,
  CheckCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import SearchBar from '../../components/common/SearchBar';
import FilterBar, { FilterSelect } from '../../components/common/FilterBar';
import Card, { CardHeader, CardBody } from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import { formatDate, formatCurrency } from '../../utils/helpers';

/**
 * Provider Schedule page
 * Calendar and schedule view for service appointments
 */
const ProviderSchedule = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock schedule data
  const [schedule, setSchedule] = useState([
    {
      id: 'SR003',
      customer: 'Michael Brown',
      vehicle: 'Ford F-150 2021',
      licensePlate: 'DEF-9012',
      service: 'Battery Replacement',
      date: '2024-01-24',
      time: '9:00 AM',
      duration: 60,
      status: 'scheduled',
      estimatedCost: 199.99,
      location: '789 Pine Rd, City, State 12345',
      customerPhone: '+1 (555) 345-6789',
    },
    {
      id: 'SR004',
      customer: 'Emily Davis',
      vehicle: 'BMW 3 Series 2020',
      licensePlate: 'GHI-3456',
      service: 'Full Service & Inspection',
      date: '2024-01-25',
      time: '11:00 AM',
      duration: 120,
      status: 'scheduled',
      estimatedCost: 299.99,
      location: '321 Elm St, City, State 12345',
      customerPhone: '+1 (555) 456-7890',
    },
    {
      id: 'SR001',
      customer: 'John Smith',
      vehicle: 'Toyota Camry 2020',
      licensePlate: 'ABC-1234',
      service: 'Oil Change & Tire Rotation',
      date: '2024-01-22',
      time: '10:00 AM',
      duration: 45,
      status: 'scheduled',
      estimatedCost: 89.99,
      location: '123 Main St, City, State 12345',
      customerPhone: '+1 (555) 123-4567',
    },
    {
      id: 'SR005',
      customer: 'David Wilson',
      vehicle: 'Chevrolet Silverado 2020',
      licensePlate: 'JKL-7890',
      service: 'AC System Repair',
      date: '2024-01-26',
      time: '2:00 PM',
      duration: 180,
      status: 'scheduled',
      estimatedCost: 450.00,
      location: '654 Maple Dr, City, State 12345',
      customerPhone: '+1 (555) 567-8901',
    },
  ]);

  // Filter schedule
  const filteredSchedule = useMemo(() => {
    return schedule.filter((item) => {
      const matchesSearch =
        item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.service.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [schedule, searchTerm, statusFilter]);

  // Navigate months
  const navigateMonth = (direction) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  // Get appointments for a specific date
  const getAppointmentsForDate = (date) => {
    return filteredSchedule.filter(apt => apt.date === date);
  };

  // Generate calendar days
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const month = currentDate.toLocaleString('default', { month: 'long' });
  const year = currentDate.getFullYear();

  // Get today's appointments
  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = getAppointmentsForDate(today);

  return (
    <DashboardLayout role="provider" userName="AutoCare Pro" userEmail="contact@autocarepro.com">
      <div className="space-y-6">
        <PageHeader
          title="Schedule"
          description="View and manage your service appointments"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar View */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {month} {year}
                  </h2>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigateMonth(-1)}
                    >
                      <ChevronLeft size={16} />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentDate(new Date())}
                    >
                      Today
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigateMonth(1)}
                    >
                      <ChevronRight size={16} />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardBody>
                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {/* Day headers */}
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-center text-sm font-semibold text-gray-700 py-2">
                      {day}
                    </div>
                  ))}
                  
                  {/* Empty cells */}
                  {Array.from({ length: firstDay }).map((_, i) => (
                    <div key={`empty-${i}`} className="aspect-square"></div>
                  ))}
                  
                  {/* Calendar days */}
                  {Array.from({ length: daysInMonth }, (_, i) => {
                    const day = i + 1;
                    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    const dayAppointments = getAppointmentsForDate(dateStr);
                    const isToday = dateStr === today;
                    
                    return (
                      <div
                        key={day}
                        className={`aspect-square border border-gray-200 rounded-lg p-1 ${
                          isToday ? 'bg-primary-50 border-primary-300' : ''
                        } ${dayAppointments.length > 0 ? 'bg-blue-50' : ''}`}
                      >
                        <div className={`text-sm font-medium mb-1 ${isToday ? 'text-primary-600' : 'text-gray-900'}`}>
                          {day}
                        </div>
                        {dayAppointments.length > 0 && (
                          <div className="space-y-1">
                            {dayAppointments.slice(0, 2).map((apt) => (
                              <div
                                key={apt.id}
                                className="text-xs bg-primary-600 text-white rounded px-1 truncate"
                                title={`${apt.time} - ${apt.service}`}
                              >
                                {apt.time}
                              </div>
                            ))}
                            {dayAppointments.length > 2 && (
                              <div className="text-xs text-gray-600">
                                +{dayAppointments.length - 2} more
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardBody>
            </Card>

            {/* Schedule List */}
            <Card className="mt-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">All Appointments</h2>
                  <Badge variant="status" type="in-progress">
                    {filteredSchedule.length} Scheduled
                  </Badge>
                </div>
              </CardHeader>
              <CardBody>
                <FilterBar>
                  <SearchBar
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by customer, vehicle, or service..."
                  />
                  <FilterSelect
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    options={[
                      { value: 'all', label: 'All Status' },
                      { value: 'scheduled', label: 'Scheduled' },
                      { value: 'in-progress', label: 'In Progress' },
                      { value: 'completed', label: 'Completed' },
                    ]}
                  />
                </FilterBar>

                <div className="mt-4 space-y-3">
                  {filteredSchedule.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-gray-900">{appointment.service}</h3>
                            <Badge variant="status" type="in-progress">
                              {appointment.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 font-mono">{appointment.id}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">
                            {formatCurrency(appointment.estimatedCost)}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Car size={16} className="text-gray-400" />
                          <span>{appointment.vehicle} ({appointment.licensePlate})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CalendarIcon size={16} className="text-gray-400" />
                          <span>{formatDate(appointment.date)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={16} className="text-gray-400" />
                          <span>{appointment.time} ({appointment.duration} min)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={16} className="text-gray-400" />
                          <span className="truncate">{appointment.location}</span>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <p className="text-sm">
                          <span className="text-gray-600">Customer: </span>
                          <span className="font-medium text-gray-900">{appointment.customer}</span>
                          <span className="text-gray-500 ml-2">({appointment.customerPhone})</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Today's Schedule Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-gray-900">Today's Schedule</h2>
              </CardHeader>
              <CardBody>
                {todayAppointments.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <CalendarIcon className="mx-auto mb-3 text-gray-400" size={40} />
                    <p>No appointments today</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {todayAppointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="p-3 border border-gray-200 rounded-lg"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <Clock size={16} className="text-primary-600" />
                          <span className="font-semibold text-gray-900">{appointment.time}</span>
                        </div>
                        <h3 className="font-medium text-sm text-gray-900 mb-1">
                          {appointment.service}
                        </h3>
                        <p className="text-xs text-gray-600">{appointment.customer}</p>
                        <p className="text-xs text-gray-600">{appointment.vehicle}</p>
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

export default ProviderSchedule;

