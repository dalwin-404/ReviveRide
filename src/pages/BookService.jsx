import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  Car, 
  Wrench, 
  MapPin, 
  Calendar,
  Clock,
  CheckCircle
} from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card, { CardHeader, CardBody } from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import { serviceTypes, vehicles } from '../data/mockData';
import { formatCurrency } from '../utils/helpers';

/**
 * Book a Service page
 * Multi-step form for booking vehicle services
 */
const BookService = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Vehicle details
    vehicleId: '',
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: '',
    vehicleMileage: '',
    
    // Step 2: Service selection
    serviceType: '',
    serviceDescription: '',
    
    // Step 3: Location
    location: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    
    // Step 4: Date & time
    date: '',
    time: '',
    
    // Step 5: Review (calculated)
    estimatedCost: 0,
  });

  const [errors, setErrors] = useState({});

  // Step configuration
  const steps = [
    { number: 1, title: 'Vehicle Details', icon: Car },
    { number: 2, title: 'Service Selection', icon: Wrench },
    { number: 3, title: 'Location', icon: MapPin },
    { number: 4, title: 'Date & Time', icon: Calendar },
    { number: 5, title: 'Review & Confirm', icon: CheckCircle },
  ];

  // Service pricing (mock)
  const servicePricing = {
    'Oil Change': 45.99,
    'Brake Inspection': 89.99,
    'Tire Rotation': 29.99,
    'AC Repair': 250.00,
    'Battery Replacement': 149.99,
    'Annual Inspection': 75.00,
    'Engine Diagnostic': 120.00,
    'Transmission Service': 200.00,
    'Wheel Alignment': 80.00,
    'Fluid Flush': 95.00,
  };

  // Get user's vehicles (mock - in real app, fetch from API)
  const userVehicles = vehicles.filter(v => v.customerId === 'C001');

  // Handle input change
  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: '',
      }));
    }

    // Auto-fill vehicle details when vehicle is selected
    if (field === 'vehicleId' && value) {
      const selectedVehicle = userVehicles.find(v => v.id === value);
      if (selectedVehicle) {
        setFormData(prev => ({
          ...prev,
          vehicleId: value,
          vehicleMake: selectedVehicle.make,
          vehicleModel: selectedVehicle.model,
          vehicleYear: selectedVehicle.year.toString(),
          vehicleMileage: selectedVehicle.mileage.toString(),
        }));
      }
    }

    // Calculate estimated cost when service is selected
    if (field === 'serviceType' && value) {
      const cost = servicePricing[value] || 0;
      setFormData(prev => ({
        ...prev,
        serviceType: value,
        estimatedCost: cost,
      }));
    }
  };

  // Validation for each step
  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData.vehicleId) newErrors.vehicleId = 'Please select a vehicle';
        break;
      case 2:
        if (!formData.serviceType) newErrors.serviceType = 'Please select a service type';
        break;
      case 3:
        if (!formData.location) newErrors.location = 'Please enter a location';
        if (!formData.address) newErrors.address = 'Please enter an address';
        if (!formData.city) newErrors.city = 'Please enter a city';
        if (!formData.state) newErrors.state = 'Please enter a state';
        if (!formData.zipCode) newErrors.zipCode = 'Please enter a zip code';
        break;
      case 4:
        if (!formData.date) newErrors.date = 'Please select a date';
        if (!formData.time) newErrors.time = 'Please select a time';
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Check if current step is valid
  const isStepValid = () => {
    return validateStep(currentStep);
  };

  // Handle next step
  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  // Handle previous step
  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Handle form submission
  const handleSubmit = () => {
    // In a real app, this would submit to the backend
    console.log('Booking submitted:', formData);
    
    // Navigate to payment page with booking data
    navigate('/dashboard/customer/payment', {
      state: {
        serviceType: formData.serviceType,
        vehicle: `${formData.vehicleYear} ${formData.vehicleMake} ${formData.vehicleModel}`,
        date: formData.date,
        time: formData.time,
        location: formData.location === 'home' ? 'At My Home/Office' : 'At Service Shop',
        address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}`,
        estimatedCost: formData.estimatedCost,
      },
    });
  };

  // Render step indicator
  const renderStepIndicator = () => {
    return (
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.number;
            const isCompleted = currentStep > step.number;
            const isLast = index === steps.length - 1;

            return (
              <React.Fragment key={step.number}>
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
                      isCompleted
                        ? 'bg-primary-600 text-white'
                        : isActive
                        ? 'bg-primary-600 text-white ring-4 ring-primary-100'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {isCompleted ? (
                      <Check size={20} />
                    ) : (
                      <Icon size={20} />
                    )}
                  </div>
                  <p
                    className={`mt-2 text-xs sm:text-sm font-medium text-center ${
                      isActive ? 'text-primary-600' : isCompleted ? 'text-gray-600' : 'text-gray-400'
                    }`}
                  >
                    {step.title}
                  </p>
                </div>
                {!isLast && (
                  <div
                    className={`flex-1 h-0.5 mx-2 sm:mx-4 ${
                      isCompleted ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  };

  // Render step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Your Vehicle</h2>
              <p className="text-gray-600">Choose the vehicle that needs service</p>
            </div>

            <Select
              label="Vehicle"
              value={formData.vehicleId}
              onChange={(e) => handleChange('vehicleId', e.target.value)}
              error={errors.vehicleId}
              options={[
                { value: '', label: 'Select a vehicle...' },
                ...userVehicles.map(vehicle => ({
                  value: vehicle.id,
                  label: `${vehicle.year} ${vehicle.make} ${vehicle.model} - ${vehicle.licensePlate}`,
                })),
              ]}
            />

            {formData.vehicleId && (
              <div className="p-4 bg-primary-50 rounded-lg border border-primary-200">
                <h3 className="font-semibold text-gray-900 mb-2">Vehicle Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Make:</span>
                    <span className="ml-2 font-medium text-gray-900">{formData.vehicleMake}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Model:</span>
                    <span className="ml-2 font-medium text-gray-900">{formData.vehicleModel}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Year:</span>
                    <span className="ml-2 font-medium text-gray-900">{formData.vehicleYear}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Mileage:</span>
                    <span className="ml-2 font-medium text-gray-900">
                      {parseInt(formData.vehicleMileage || 0).toLocaleString()} miles
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Service Type</h2>
              <p className="text-gray-600">Choose the service you need</p>
            </div>

            <Select
              label="Service Type"
              value={formData.serviceType}
              onChange={(e) => handleChange('serviceType', e.target.value)}
              error={errors.serviceType}
              options={[
                { value: '', label: 'Select a service...' },
                ...serviceTypes.map(type => ({
                  value: type,
                  label: type,
                })),
              ]}
            />

            {formData.serviceType && (
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{formData.serviceType}</h3>
                  <span className="text-lg font-bold text-primary-600">
                    {formatCurrency(formData.estimatedCost)}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Estimated cost for {formData.serviceType.toLowerCase()}
                </p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Additional Notes (Optional)
              </label>
              <textarea
                value={formData.serviceDescription}
                onChange={(e) => handleChange('serviceDescription', e.target.value)}
                placeholder="Any specific requirements or issues to mention..."
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Service Location</h2>
              <p className="text-gray-600">Where would you like the service to be performed?</p>
            </div>

            <Select
              label="Location Type"
              value={formData.location}
              onChange={(e) => handleChange('location', e.target.value)}
              error={errors.location}
              options={[
                { value: '', label: 'Select location type...' },
                { value: 'home', label: 'At My Home/Office' },
                { value: 'shop', label: 'At Service Shop' },
              ]}
            />

            <Input
              label="Street Address"
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              error={errors.address}
              placeholder="123 Main Street"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="City"
                value={formData.city}
                onChange={(e) => handleChange('city', e.target.value)}
                error={errors.city}
                placeholder="City"
              />
              <Input
                label="State"
                value={formData.state}
                onChange={(e) => handleChange('state', e.target.value)}
                error={errors.state}
                placeholder="State"
              />
            </div>

            <Input
              label="Zip Code"
              value={formData.zipCode}
              onChange={(e) => handleChange('zipCode', e.target.value)}
              error={errors.zipCode}
              placeholder="12345"
            />
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Schedule Date & Time</h2>
              <p className="text-gray-600">When would you like to schedule the service?</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Date"
                type="date"
                value={formData.date}
                onChange={(e) => handleChange('date', e.target.value)}
                error={errors.date}
                min={new Date().toISOString().split('T')[0]}
              />
              <Input
                label="Time"
                type="time"
                value={formData.time}
                onChange={(e) => handleChange('time', e.target.value)}
                error={errors.time}
              />
            </div>

            {formData.date && formData.time && (
              <div className="p-4 bg-primary-50 rounded-lg border border-primary-200">
                <div className="flex items-center gap-3">
                  <Calendar className="text-primary-600" size={20} />
                  <div>
                    <p className="font-semibold text-gray-900">
                      {new Date(formData.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                    <p className="text-sm text-gray-600">
                      <Clock size={14} className="inline mr-1" />
                      {formData.time}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 5:
        const selectedVehicle = userVehicles.find(v => v.id === formData.vehicleId);
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Confirm</h2>
              <p className="text-gray-600">Please review your booking details before confirming</p>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-gray-900">Vehicle Information</h3>
                </CardHeader>
                <CardBody>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Vehicle:</span>
                      <span className="ml-2 font-medium text-gray-900">
                        {formData.vehicleYear} {formData.vehicleMake} {formData.vehicleModel}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">License Plate:</span>
                      <span className="ml-2 font-medium text-gray-900">
                        {selectedVehicle?.licensePlate || 'N/A'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Mileage:</span>
                      <span className="ml-2 font-medium text-gray-900">
                        {parseInt(formData.vehicleMileage || 0).toLocaleString()} miles
                      </span>
                    </div>
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-gray-900">Service Details</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Service Type:</span>
                      <span className="font-medium text-gray-900">{formData.serviceType}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Estimated Cost:</span>
                      <span className="font-bold text-primary-600 text-lg">
                        {formatCurrency(formData.estimatedCost)}
                      </span>
                    </div>
                    {formData.serviceDescription && (
                      <div className="pt-2 border-t border-gray-200">
                        <span className="text-gray-600 text-sm">Notes:</span>
                        <p className="text-sm text-gray-900 mt-1">{formData.serviceDescription}</p>
                      </div>
                    )}
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-gray-900">Location</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-1 text-sm">
                    <p className="font-medium text-gray-900">{formData.address}</p>
                    <p className="text-gray-600">
                      {formData.city}, {formData.state} {formData.zipCode}
                    </p>
                    <p className="text-gray-500 text-xs mt-2">
                      Location Type: {formData.location === 'home' ? 'At My Home/Office' : 'At Service Shop'}
                    </p>
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-gray-900">Schedule</h3>
                </CardHeader>
                <CardBody>
                  <div className="flex items-center gap-3">
                    <Calendar className="text-primary-600" size={20} />
                    <div>
                      <p className="font-medium text-gray-900">
                        {new Date(formData.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                      <p className="text-sm text-gray-600">
                        <Clock size={14} className="inline mr-1" />
                        {formData.time}
                      </p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <DashboardLayout 
      role="customer" 
      userName="John Smith" 
      userEmail="john.smith@email.com"
    >
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Book a Service</h1>
                <p className="text-gray-600 mt-1">Schedule your vehicle service in a few easy steps</p>
              </div>
            </div>
          </CardHeader>
          <CardBody>
            {/* Step Indicator */}
            {renderStepIndicator()}

            {/* Step Content */}
            <div className="min-h-[400px]">
              {renderStepContent()}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="flex items-center gap-2"
              >
                <ChevronLeft size={20} />
                Previous
              </Button>

              <div className="text-sm text-gray-600">
                Step {currentStep} of {steps.length}
              </div>

              {currentStep < steps.length ? (
                <Button
                  onClick={handleNext}
                  disabled={!isStepValid()}
                  className="flex items-center gap-2"
                >
                  Next
                  <ChevronRight size={20} />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  className="flex items-center gap-2 bg-success-600 hover:bg-success-700"
                >
                  <CheckCircle size={20} />
                  Confirm Booking
                </Button>
              )}
            </div>
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BookService;

