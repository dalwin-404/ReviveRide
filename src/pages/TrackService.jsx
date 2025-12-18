import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Clock,
  CheckCircle,
  XCircle,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Navigation,
  Calendar,
  Wrench,
  User,
  Car,
  DollarSign,
} from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card, { CardHeader, CardBody } from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { formatCurrency, formatDate, formatDateTime } from '../utils/helpers';

/**
 * Track Service page
 * Real-time tracking of service booking status
 */
const TrackService = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Mock service data (in real app, fetch by ID)
  const [serviceData] = useState({
    id: id || 'SR001',
    serviceType: 'Oil Change',
    vehicle: 'Toyota Camry 2020',
    licensePlate: 'ABC-1234',
    provider: {
      name: 'AutoCare Pro',
      phone: '+1 (555) 123-4567',
      email: 'contact@autocarepro.com',
      address: '123 Auto Service Lane, City, State 12345',
      rating: 4.8,
      reviews: 245,
    },
    scheduledDate: '2024-01-20',
    scheduledTime: '10:00 AM',
    estimatedCost: 45.99,
    status: 'in-progress',
    currentStatus: 'Service in progress',
    location: {
      lat: 40.7128,
      lng: -74.0060,
      address: '123 Auto Service Lane, City, State 12345',
    },
  });

  // Status timeline steps
  const statusSteps = [
    {
      id: 'booked',
      label: 'Booking Confirmed',
      description: 'Your service booking has been confirmed',
      status: 'completed',
      timestamp: '2024-01-15T10:00:00Z',
      icon: CheckCircle,
    },
    {
      id: 'assigned',
      label: 'Provider Assigned',
      description: 'AutoCare Pro has been assigned to your service',
      status: 'completed',
      timestamp: '2024-01-16T14:30:00Z',
      icon: User,
    },
    {
      id: 'en-route',
      label: 'Provider En Route',
      description: 'Provider is on the way to your location',
      status: 'completed',
      timestamp: '2024-01-20T09:30:00Z',
      icon: Navigation,
    },
    {
      id: 'arrived',
      label: 'Provider Arrived',
      description: 'Provider has arrived at your location',
      status: 'completed',
      timestamp: '2024-01-20T09:45:00Z',
      icon: MapPin,
    },
    {
      id: 'in-progress',
      label: 'Service In Progress',
      description: 'Service is currently being performed',
      status: 'active',
      timestamp: '2024-01-20T10:00:00Z',
      icon: Wrench,
    },
    {
      id: 'completed',
      label: 'Service Completed',
      description: 'Service has been completed successfully',
      status: 'pending',
      timestamp: null,
      icon: CheckCircle,
    },
  ];

  // Get current step index
  const getCurrentStepIndex = () => {
    return statusSteps.findIndex(step => step.status === 'active') || 
           statusSteps.findIndex(step => step.status === 'pending');
  };

  const currentStepIndex = getCurrentStepIndex();

  // Handle chat button click
  const handleChat = () => {
    // In a real app, this would open a chat interface
    alert('Chat functionality would open here. You can message your service provider in real-time.');
  };

  // Handle call provider
  const handleCall = () => {
    window.location.href = `tel:${serviceData.provider.phone}`;
  };

  // Handle email provider
  const handleEmail = () => {
    window.location.href = `mailto:${serviceData.provider.email}`;
  };

  return (
    <DashboardLayout 
      role="customer" 
      userName="John Smith" 
      userEmail="john.smith@email.com"
    >
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Track Service</h1>
            <p className="text-gray-600 mt-1">Service ID: {serviceData.id}</p>
          </div>
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard/customer')}
          >
            Back to Dashboard
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Status Timeline */}
          <div className="lg:col-span-2 space-y-6">
            {/* Service Overview Card */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Service Details</h2>
                  <Badge variant="status" type={serviceData.status} />
                </div>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <Wrench className="text-primary-600" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Service Type</p>
                      <p className="font-semibold text-gray-900">{serviceData.serviceType}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <Car className="text-primary-600" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Vehicle</p>
                      <p className="font-semibold text-gray-900">{serviceData.vehicle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <Calendar className="text-primary-600" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Scheduled</p>
                      <p className="font-semibold text-gray-900">
                        {formatDate(serviceData.scheduledDate)} at {serviceData.scheduledTime}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <DollarSign className="text-primary-600" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Estimated Cost</p>
                      <p className="font-semibold text-gray-900">
                        {formatCurrency(serviceData.estimatedCost)}
                      </p>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Status Timeline */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-gray-900">Status Timeline</h2>
                <p className="text-sm text-gray-600 mt-1">{serviceData.currentStatus}</p>
              </CardHeader>
              <CardBody>
                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200">
                    <div
                      className="absolute top-0 left-0 w-full bg-primary-600 transition-all duration-500"
                      style={{ height: `${(currentStepIndex / (statusSteps.length - 1)) * 100}%` }}
                    />
                  </div>

                  {/* Timeline Steps */}
                  <div className="space-y-6">
                    {statusSteps.map((step, index) => {
                      const Icon = step.icon;
                      const isCompleted = step.status === 'completed';
                      const isActive = step.status === 'active';
                      const isPending = step.status === 'pending';

                      return (
                        <div key={step.id} className="relative flex items-start gap-4">
                          {/* Icon Circle */}
                          <div
                            className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                              isCompleted
                                ? 'bg-primary-600 text-white shadow-lg'
                                : isActive
                                ? 'bg-primary-600 text-white shadow-lg ring-4 ring-primary-100 animate-pulse'
                                : 'bg-gray-200 text-gray-400'
                            }`}
                          >
                            <Icon size={20} />
                            {isActive && (
                              <div className="absolute inset-0 rounded-full bg-primary-600 animate-ping opacity-75" />
                            )}
                          </div>

                          {/* Content */}
                          <div className="flex-1 pt-1">
                            <div className="flex items-center justify-between mb-1">
                              <h3
                                className={`font-semibold ${
                                  isCompleted || isActive
                                    ? 'text-gray-900'
                                    : 'text-gray-400'
                                }`}
                              >
                                {step.label}
                              </h3>
                              {step.timestamp && (
                                <span className="text-xs text-gray-500">
                                  {formatDateTime(step.timestamp)}
                                </span>
                              )}
                            </div>
                            <p
                              className={`text-sm ${
                                isCompleted || isActive
                                  ? 'text-gray-600'
                                  : 'text-gray-400'
                              }`}
                            >
                              {step.description}
                            </p>
                            {isActive && (
                              <div className="mt-2 flex items-center gap-2 text-primary-600 text-sm">
                                <Clock size={14} />
                                <span>In progress...</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Map Placeholder */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Service Location</h2>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin size={16} />
                    <span>{serviceData.location.address}</span>
                  </div>
                </div>
              </CardHeader>
              <CardBody>
                {/* Map Placeholder */}
                <div className="relative w-full h-64 sm:h-80 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                  {/* Map placeholder with grid pattern */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-primary-100">
                    <div className="absolute inset-0 opacity-10" style={{
                      backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
                      backgroundSize: '20px 20px'
                    }} />
                  </div>
                  
                  {/* Center marker */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="relative">
                      <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                        <MapPin className="text-white" size={24} />
                      </div>
                      <div className="absolute inset-0 bg-primary-600 rounded-full animate-ping opacity-75" />
                    </div>
                  </div>

                  {/* Location info overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm font-medium text-gray-900">
                        Service Location
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">{serviceData.location.address}</p>
                  </div>

                  {/* Map controls placeholder */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <button
                      className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                      aria-label="Zoom in"
                    >
                      <span className="text-gray-700 font-bold">+</span>
                    </button>
                    <button
                      className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                      aria-label="Zoom out"
                    >
                      <span className="text-gray-700 font-bold">−</span>
                    </button>
                  </div>
                </div>

                {/* Map actions */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(`https://maps.google.com/?q=${serviceData.location.lat},${serviceData.location.lng}`, '_blank')}
                  >
                    <Navigation size={16} className="mr-2" />
                    Open in Maps
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${serviceData.location.lat},${serviceData.location.lng}`, '_blank')}
                  >
                    Get Directions
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Sidebar - Provider Details & Actions */}
          <div className="space-y-6">
            {/* Provider Details Card */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-gray-900">Service Provider</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  {/* Provider Info */}
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <User className="text-primary-600" size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{serviceData.provider.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <span
                                key={i}
                                className={`text-sm ${
                                  i < Math.floor(serviceData.provider.rating)
                                    ? 'text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              >
                                ★
                              </span>
                            ))}
                          </div>
                          <span className="text-xs text-gray-600 ml-1">
                            {serviceData.provider.rating} ({serviceData.provider.reviews} reviews)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={handleCall}
                      className="w-full flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all text-left"
                    >
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Phone className="text-green-600" size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Call Provider</p>
                        <p className="text-xs text-gray-600">{serviceData.provider.phone}</p>
                      </div>
                    </button>

                    <button
                      onClick={handleEmail}
                      className="w-full flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all text-left"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Mail className="text-blue-600" size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Email Provider</p>
                        <p className="text-xs text-gray-600">{serviceData.provider.email}</p>
                      </div>
                    </button>
                  </div>

                  {/* Provider Address */}
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-start gap-3">
                      <MapPin className="text-gray-400 mt-1" size={18} />
                      <div>
                        <p className="text-sm font-medium text-gray-900 mb-1">Provider Address</p>
                        <p className="text-xs text-gray-600">{serviceData.provider.address}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Chat Button Card */}
            <Card className="bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
              <CardBody>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <MessageCircle className="text-white" size={32} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Need Help?</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Chat with your service provider in real-time
                  </p>
                  <Button
                    onClick={handleChat}
                    className="w-full bg-primary-600 hover:bg-primary-700"
                    size="lg"
                  >
                    <MessageCircle size={20} className="mr-2" />
                    Start Chat
                  </Button>
                </div>
              </CardBody>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => navigate('/dashboard/customer')}
                  >
                    View All Bookings
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => alert('Download receipt')}
                  >
                    Download Receipt
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => alert('Cancel service')}
                  >
                    Cancel Service
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TrackService;

