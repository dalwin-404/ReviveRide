import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import Card, { CardHeader, CardBody } from '../components/Card';
import { serviceRequests } from '../data/mockData';
import Badge from '../components/Badge';
import { formatCurrency } from '../utils/helpers';

/**
 * Calendar page - View service appointments in calendar format
 */
const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // Get month and year
  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();
  
  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();
  
  // Month names
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  // Navigate months
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };
  
  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };
  
  // Get appointments for a specific date
  const getAppointmentsForDate = (date) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
    return serviceRequests.filter(req => req.scheduledDate === dateStr);
  };
  
  // Generate calendar days
  const calendarDays = [];
  
  // Empty cells for days before month starts
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  
  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
        <p className="text-gray-600 mt-1">View and manage service appointments</p>
      </div>
      
      {/* Calendar Navigation */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={goToPreviousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Previous month"
              >
                <ChevronLeft size={20} />
              </button>
              <h2 className="text-xl font-semibold text-gray-900">
                {monthNames[month]} {year}
              </h2>
              <button
                onClick={goToNextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Next month"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <button
              onClick={() => setCurrentDate(new Date())}
              className="px-4 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            >
              Today
            </button>
          </div>
        </CardHeader>
        <CardBody>
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Day headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center text-sm font-medium text-gray-700 py-2">
                {day}
              </div>
            ))}
            
            {/* Calendar days */}
            {calendarDays.map((day, index) => {
              if (day === null) {
                return <div key={`empty-${index}`} className="min-h-[100px]"></div>;
              }
              
              const appointments = getAppointmentsForDate(day);
              const isToday = 
                day === new Date().getDate() &&
                month === new Date().getMonth() &&
                year === new Date().getFullYear();
              
              return (
                <div
                  key={day}
                  className={`min-h-[100px] p-2 border rounded-lg ${
                    isToday ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                  }`}
                >
                  <div className={`text-sm font-medium mb-1 ${isToday ? 'text-primary-700' : 'text-gray-900'}`}>
                    {day}
                  </div>
                  <div className="space-y-1">
                    {appointments.slice(0, 2).map((appointment) => (
                      <div
                        key={appointment.id}
                        className="text-xs p-1 bg-white rounded border border-gray-200 truncate"
                        title={`${appointment.serviceType} - ${appointment.customerName}`}
                      >
                        <Badge variant="status" type={appointment.status} />
                        <span className="ml-1 text-gray-700">{appointment.serviceType}</span>
                      </div>
                    ))}
                    {appointments.length > 2 && (
                      <div className="text-xs text-gray-500 text-center">
                        +{appointments.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardBody>
      </Card>
      
      {/* Upcoming Appointments */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h2>
        </CardHeader>
        <CardBody>
          <div className="space-y-3">
            {serviceRequests
              .filter(req => req.status !== 'completed')
              .sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate))
              .slice(0, 5)
              .map((request) => (
                <div
                  key={request.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-gray-900">{request.serviceType}</h3>
                      <Badge variant="status" type={request.status} />
                    </div>
                    <p className="text-sm text-gray-600">
                      {request.customerName} - {request.vehicleModel}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {request.scheduledDate} at {request.scheduledTime}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">
                      {formatCurrency(request.estimatedCost)}
                    </p>
                  </div>
                </div>
              ))}
            {serviceRequests.filter(req => req.status !== 'completed').length === 0 && (
              <p className="text-center text-gray-500 py-4">No upcoming appointments</p>
            )}
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default Calendar;

