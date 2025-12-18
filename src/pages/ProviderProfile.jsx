import React, { useState } from 'react';
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  Wrench,
  Plus,
  X,
  Edit,
  Save,
  Check,
  Star,
  Calendar,
  DollarSign,
} from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card, { CardHeader, CardBody } from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import Badge from '../components/Badge';

/**
 * Provider Profile page
 * Manage business information, services offered, and availability schedule
 */
const ProviderProfile = () => {
  // Business info state
  const [businessInfo, setBusinessInfo] = useState({
    businessName: 'AutoCare Pro',
    businessType: 'Full Service Auto Repair',
    description: 'Professional automotive service with over 15 years of experience. We specialize in oil changes, brake repairs, tire services, and comprehensive vehicle inspections.',
    phone: '+1 (555) 123-4567',
    email: 'contact@autocarepro.com',
    website: 'www.autocarepro.com',
    address: '123 Auto Service Lane',
    city: 'City',
    state: 'State',
    zipCode: '12345',
    licenseNumber: 'AUTO-2024-001',
    yearsInBusiness: 15,
    rating: 4.8,
    totalReviews: 245,
  });

  // Services offered state
  const [services, setServices] = useState([
    {
      id: 'S001',
      name: 'Oil Change',
      description: 'Full synthetic oil change with filter replacement',
      basePrice: 49.99,
      duration: 30,
      category: 'Maintenance',
      active: true,
    },
    {
      id: 'S002',
      name: 'Brake Inspection & Repair',
      description: 'Complete brake system inspection and repair service',
      basePrice: 150.00,
      duration: 60,
      category: 'Repair',
      active: true,
    },
    {
      id: 'S003',
      name: 'Tire Rotation',
      description: 'Rotate all four tires for even wear',
      basePrice: 29.99,
      duration: 20,
      category: 'Maintenance',
      active: true,
    },
    {
      id: 'S004',
      name: 'Battery Replacement',
      description: 'Remove old battery and install new one',
      basePrice: 199.99,
      duration: 30,
      category: 'Repair',
      active: true,
    },
    {
      id: 'S005',
      name: 'AC System Repair',
      description: 'Diagnose and repair air conditioning issues',
      basePrice: 450.00,
      duration: 120,
      category: 'Repair',
      active: true,
    },
    {
      id: 'S006',
      name: 'Full Service & Inspection',
      description: 'Comprehensive vehicle inspection and service',
      basePrice: 299.99,
      duration: 90,
      category: 'Inspection',
      active: true,
    },
  ]);

  // Availability schedule state
  const [availability, setAvailability] = useState({
    monday: { enabled: true, startTime: '08:00', endTime: '17:00' },
    tuesday: { enabled: true, startTime: '08:00', endTime: '17:00' },
    wednesday: { enabled: true, startTime: '08:00', endTime: '17:00' },
    thursday: { enabled: true, startTime: '08:00', endTime: '17:00' },
    friday: { enabled: true, startTime: '08:00', endTime: '17:00' },
    saturday: { enabled: true, startTime: '09:00', endTime: '15:00' },
    sunday: { enabled: false, startTime: '09:00', endTime: '15:00' },
  });

  const [isEditingBusiness, setIsEditingBusiness] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [newService, setNewService] = useState({
    name: '',
    description: '',
    basePrice: '',
    duration: '',
    category: 'Maintenance',
  });

  // Business info handlers
  const handleBusinessInfoChange = (field, value) => {
    setBusinessInfo((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveBusinessInfo = () => {
    // In a real app, this would save to backend
    setIsEditingBusiness(false);
    alert('Business information saved successfully!');
  };

  // Service handlers
  const handleAddService = () => {
    if (!newService.name || !newService.basePrice) {
      alert('Please fill in service name and price');
      return;
    }
    const service = {
      id: `S${String(services.length + 1).padStart(3, '0')}`,
      ...newService,
      basePrice: parseFloat(newService.basePrice),
      duration: parseInt(newService.duration) || 30,
      active: true,
    };
    setServices((prev) => [...prev, service]);
    setNewService({
      name: '',
      description: '',
      basePrice: '',
      duration: '',
      category: 'Maintenance',
    });
    alert('Service added successfully!');
  };

  const handleEditService = (serviceId) => {
    const service = services.find((s) => s.id === serviceId);
    setEditingService(service);
  };

  const handleUpdateService = () => {
    if (!editingService) return;
    setServices((prev) =>
      prev.map((s) => (s.id === editingService.id ? editingService : s))
    );
    setEditingService(null);
    alert('Service updated successfully!');
  };

  const handleDeleteService = (serviceId) => {
    if (window.confirm('Are you sure you want to remove this service?')) {
      setServices((prev) => prev.filter((s) => s.id !== serviceId));
      alert('Service removed successfully!');
    }
  };

  const handleToggleService = (serviceId) => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === serviceId ? { ...s, active: !s.active } : s
      )
    );
  };

  // Availability handlers
  const handleAvailabilityChange = (day, field, value) => {
    setAvailability((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: field === 'enabled' ? value : value,
      },
    }));
  };

  const handleSaveAvailability = () => {
    // In a real app, this would save to backend
    alert('Availability schedule saved successfully!');
  };

  const serviceCategories = [
    { value: 'Maintenance', label: 'Maintenance' },
    { value: 'Repair', label: 'Repair' },
    { value: 'Inspection', label: 'Inspection' },
    { value: 'Emergency', label: 'Emergency' },
    { value: 'Other', label: 'Other' },
  ];

  const daysOfWeek = [
    { key: 'monday', label: 'Monday' },
    { key: 'tuesday', label: 'Tuesday' },
    { key: 'wednesday', label: 'Wednesday' },
    { key: 'thursday', label: 'Thursday' },
    { key: 'friday', label: 'Friday' },
    { key: 'saturday', label: 'Saturday' },
    { key: 'sunday', label: 'Sunday' },
  ];

  return (
    <DashboardLayout
      role="provider"
      userName="AutoCare Pro"
      userEmail="contact@autocare.com"
    >
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Provider Profile</h1>
          <p className="text-gray-600 mt-1">Manage your business information and services</p>
        </div>

        {/* Business Information */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Building2 className="text-primary-600" size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Business Information</h2>
                  <p className="text-sm text-gray-600">Update your business details</p>
                </div>
              </div>
              {!isEditingBusiness ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditingBusiness(true)}
                >
                  <Edit size={16} className="mr-2" />
                  Edit
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={handleSaveBusinessInfo}
                  className="bg-success-600 hover:bg-success-700"
                >
                  <Save size={16} className="mr-2" />
                  Save Changes
                </Button>
              )}
            </div>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <Input
                  label="Business Name"
                  value={businessInfo.businessName}
                  onChange={(e) => handleBusinessInfoChange('businessName', e.target.value)}
                  disabled={!isEditingBusiness}
                />
              </div>
              <div className="md:col-span-2">
                <Input
                  label="Business Type"
                  value={businessInfo.businessType}
                  onChange={(e) => handleBusinessInfoChange('businessType', e.target.value)}
                  disabled={!isEditingBusiness}
                  placeholder="e.g., Full Service Auto Repair"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={businessInfo.description}
                  onChange={(e) => handleBusinessInfoChange('description', e.target.value)}
                  disabled={!isEditingBusiness}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all disabled:bg-gray-50 disabled:cursor-not-allowed"
                  placeholder="Describe your business and services..."
                />
              </div>
              <div>
                <Input
                  label="Phone"
                  type="tel"
                  value={businessInfo.phone}
                  onChange={(e) => handleBusinessInfoChange('phone', e.target.value)}
                  disabled={!isEditingBusiness}
                />
              </div>
              <div>
                <Input
                  label="Email"
                  type="email"
                  value={businessInfo.email}
                  onChange={(e) => handleBusinessInfoChange('email', e.target.value)}
                  disabled={!isEditingBusiness}
                />
              </div>
              <div>
                <Input
                  label="Website"
                  type="url"
                  value={businessInfo.website}
                  onChange={(e) => handleBusinessInfoChange('website', e.target.value)}
                  disabled={!isEditingBusiness}
                />
              </div>
              <div>
                <Input
                  label="License Number"
                  value={businessInfo.licenseNumber}
                  onChange={(e) => handleBusinessInfoChange('licenseNumber', e.target.value)}
                  disabled={!isEditingBusiness}
                />
              </div>
              <div>
                <Input
                  label="Address"
                  value={businessInfo.address}
                  onChange={(e) => handleBusinessInfoChange('address', e.target.value)}
                  disabled={!isEditingBusiness}
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <Input
                  label="City"
                  value={businessInfo.city}
                  onChange={(e) => handleBusinessInfoChange('city', e.target.value)}
                  disabled={!isEditingBusiness}
                />
                <Input
                  label="State"
                  value={businessInfo.state}
                  onChange={(e) => handleBusinessInfoChange('state', e.target.value)}
                  disabled={!isEditingBusiness}
                />
                <Input
                  label="Zip Code"
                  value={businessInfo.zipCode}
                  onChange={(e) => handleBusinessInfoChange('zipCode', e.target.value)}
                  disabled={!isEditingBusiness}
                />
              </div>
            </div>

            {/* Business Stats */}
            <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Years in Business</p>
                <p className="text-2xl font-bold text-gray-900">{businessInfo.yearsInBusiness}</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star className="text-yellow-400 fill-yellow-400" size={20} />
                  <p className="text-2xl font-bold text-gray-900">{businessInfo.rating}</p>
                </div>
                <p className="text-sm text-gray-600">{businessInfo.totalReviews} reviews</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Total Services</p>
                <p className="text-2xl font-bold text-gray-900">{services.length}</p>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Services Offered */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Wrench className="text-primary-600" size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Services Offered</h2>
                  <p className="text-sm text-gray-600">Manage your service offerings</p>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardBody>
            {/* Add New Service */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">Add New Service</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Service Name"
                  value={newService.name}
                  onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                  placeholder="e.g., Oil Change"
                />
                <Input
                  label="Base Price ($)"
                  type="number"
                  value={newService.basePrice}
                  onChange={(e) => setNewService({ ...newService, basePrice: e.target.value })}
                  placeholder="49.99"
                />
                <Input
                  label="Description"
                  value={newService.description}
                  onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                  placeholder="Service description..."
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Duration (minutes)"
                    type="number"
                    value={newService.duration}
                    onChange={(e) => setNewService({ ...newService, duration: e.target.value })}
                    placeholder="30"
                  />
                  <Select
                    label="Category"
                    value={newService.category}
                    onChange={(e) => setNewService({ ...newService, category: e.target.value })}
                    options={serviceCategories}
                  />
                </div>
              </div>
              <Button
                onClick={handleAddService}
                className="mt-4 bg-primary-600 hover:bg-primary-700"
              >
                <Plus size={16} className="mr-2" />
                Add Service
              </Button>
            </div>

            {/* Services List */}
            <div className="space-y-4">
              {services.map((service) => (
                <div
                  key={service.id}
                  className={`p-4 border rounded-lg transition-all ${
                    service.active
                      ? 'border-gray-200 bg-white'
                      : 'border-gray-200 bg-gray-50 opacity-60'
                  }`}
                >
                  {editingService?.id === service.id ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="Service Name"
                          value={editingService.name}
                          onChange={(e) =>
                            setEditingService({ ...editingService, name: e.target.value })
                          }
                        />
                        <Input
                          label="Base Price ($)"
                          type="number"
                          value={editingService.basePrice}
                          onChange={(e) =>
                            setEditingService({
                              ...editingService,
                              basePrice: parseFloat(e.target.value),
                            })
                          }
                        />
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description
                          </label>
                          <textarea
                            value={editingService.description}
                            onChange={(e) =>
                              setEditingService({ ...editingService, description: e.target.value })
                            }
                            rows={2}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          />
                        </div>
                        <Input
                          label="Duration (minutes)"
                          type="number"
                          value={editingService.duration}
                          onChange={(e) =>
                            setEditingService({
                              ...editingService,
                              duration: parseInt(e.target.value),
                            })
                          }
                        />
                        <Select
                          label="Category"
                          value={editingService.category}
                          onChange={(e) =>
                            setEditingService({ ...editingService, category: e.target.value })
                          }
                          options={serviceCategories}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          onClick={handleUpdateService}
                          size="sm"
                          className="bg-success-600 hover:bg-success-700"
                        >
                          <Check size={16} className="mr-2" />
                          Save
                        </Button>
                        <Button
                          onClick={() => setEditingService(null)}
                          variant="outline"
                          size="sm"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-gray-900">{service.name}</h3>
                          <Badge variant="status" type={service.active ? 'completed' : 'cancelled'}>
                            {service.active ? 'Active' : 'Inactive'}
                          </Badge>
                          <Badge variant="priority" type="normal">{service.category}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <DollarSign size={14} />
                            <span className="font-semibold text-gray-900">
                              ${service.basePrice.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={14} />
                            <span>{service.duration} min</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button
                          onClick={() => handleEditService(service.id)}
                          variant="outline"
                          size="sm"
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          onClick={() => handleToggleService(service.id)}
                          variant="outline"
                          size="sm"
                          className={service.active ? 'text-warning-600' : 'text-success-600'}
                        >
                          {service.active ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button
                          onClick={() => handleDeleteService(service.id)}
                          variant="outline"
                          size="sm"
                          className="text-red-600 border-red-300 hover:bg-red-50"
                        >
                          <X size={16} />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Availability Schedule */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Calendar className="text-primary-600" size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Availability Schedule</h2>
                  <p className="text-sm text-gray-600">Set your working hours</p>
                </div>
              </div>
              <Button
                onClick={handleSaveAvailability}
                size="sm"
                className="bg-success-600 hover:bg-success-700"
              >
                <Save size={16} className="mr-2" />
                Save Schedule
              </Button>
            </div>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {daysOfWeek.map((day) => {
                const daySchedule = availability[day.key];
                return (
                  <div
                    key={day.key}
                    className={`p-4 border rounded-lg transition-all ${
                      daySchedule.enabled
                        ? 'border-primary-200 bg-primary-50/30'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-3 flex-1">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={daySchedule.enabled}
                            onChange={(e) =>
                              handleAvailabilityChange(day.key, 'enabled', e.target.checked)
                            }
                            className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                          />
                          <span className="font-medium text-gray-900 w-24">{day.label}</span>
                        </label>
                        {daySchedule.enabled && (
                          <div className="flex items-center gap-2 flex-1">
                            <Input
                              type="time"
                              value={daySchedule.startTime}
                              onChange={(e) =>
                                handleAvailabilityChange(day.key, 'startTime', e.target.value)
                              }
                              className="flex-1"
                            />
                            <span className="text-gray-500">to</span>
                            <Input
                              type="time"
                              value={daySchedule.endTime}
                              onChange={(e) =>
                                handleAvailabilityChange(day.key, 'endTime', e.target.value)
                              }
                              className="flex-1"
                            />
                          </div>
                        )}
                        {!daySchedule.enabled && (
                          <span className="text-sm text-gray-500 italic">Closed</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Schedule Summary */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">Schedule Summary</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {daysOfWeek.map((day) => {
                  const daySchedule = availability[day.key];
                  return (
                    <div
                      key={day.key}
                      className="p-3 bg-gray-50 rounded-lg text-sm"
                    >
                      <p className="font-medium text-gray-900 mb-1">{day.label}</p>
                      {daySchedule.enabled ? (
                        <p className="text-gray-600">
                          {daySchedule.startTime} - {daySchedule.endTime}
                        </p>
                      ) : (
                        <p className="text-gray-400 italic">Closed</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ProviderProfile;

