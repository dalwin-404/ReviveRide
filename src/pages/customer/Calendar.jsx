import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Wrench,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import { formatDate } from '../../utils/helpers';

/**
 * Customer Calendar page
 * Calendar view of service appointments
 */
const CustomerCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Mock appointments data
  const appointments = [
    {
      id: 'SR001',
      service: 'Oil Change',
      vehicle: 'Toyota Camry 2020',
      provider: 'AutoCare Pro',
      date: '2024-01-20',
      time: '10:00 AM',
      status: 'confirmed',
      location: '123 Auto Service Lane',
    },
    {
      id: 'SR002',
      service: 'Tire Rotation',
      vehicle: 'Honda Civic 2019',
      provider: 'QuickFix Auto',
      date: '2024-01-22',
      time: '2:00 PM',
      status: 'pending',
      location: '456 Mechanic Blvd',
    },
    {
      id: 'SR005',
      service: 'AC Repair',
      vehicle: 'Toyota Camry 2020',
      provider: 'AC Cool Auto',
      date: '2024-01-25',
      time: '3:00 PM',
      status: 'pending',
      location: '147 Cool Drive',
    },
  ];

  // Get current month/year
  const month = currentDate.toLocaleString('default', { month: 'long' });
  const year = currentDate.getFullYear();

  // Navigate months
  const navigateMonth = (direction) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  // Get appointments for a specific date
  const getAppointmentsForDate = (date) => {
    return appointments.filter(apt => apt.date === date);
  };

  // Generate calendar days (simplified - showing current month)
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  return (
    <DashboardLayout role="customer" userName="John Smith" userEmail="john.smith@email.com">
      <div className="space-y-6">
        <PageHeader
          title="Calendar"
          description="View and manage your service appointments"
          actions={
            <Link to="/dashboard/customer/book-service">
              <Button>
                <Plus size={16} className="mr-2" />
                Book Appointment
              </Button>
            </Link>
          }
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
                  
                  {/* Empty cells for days before month starts */}
                  {Array.from({ length: firstDay }).map((_, i) => (
                    <div key={`empty-${i}`} className="aspect-square"></div>
                  ))}
                  
                  {/* Calendar days */}
                  {Array.from({ length: daysInMonth }, (_, i) => {
                    const day = i + 1;
                    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    const dayAppointments = getAppointmentsForDate(dateStr);
                    const isToday = dateStr === new Date().toISOString().split('T')[0];
                    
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
                                title={apt.service}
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
          </div>

          {/* Upcoming Appointments */}
          <div>
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h2>
              </CardHeader>
              <CardBody>
                {appointments.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <CalendarIcon className="mx-auto mb-3 text-gray-400" size={40} />
                    <p>No upcoming appointments</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {appointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="p-3 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="font-semibold text-sm text-gray-900">
                              {appointment.service}
                            </h3>
                            <p className="text-xs text-gray-600">{appointment.vehicle}</p>
                          </div>
                          <Badge variant="status" type={appointment.status === 'confirmed' ? 'in-progress' : 'pending'}>
                            {appointment.status}
                          </Badge>
                        </div>
                        <div className="space-y-1 text-xs text-gray-600">
                          <div className="flex items-center gap-1">
                            <CalendarIcon size={12} />
                            {formatDate(appointment.date)}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={12} />
                            {appointment.time}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin size={12} />
                            {appointment.provider}
                          </div>
                        </div>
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

export default CustomerCalendar;

