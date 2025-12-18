import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  CreditCard, 
  Lock, 
  CheckCircle, 
  ChevronLeft,
  Building2,
  Wallet,
  Shield,
  Calendar,
  MapPin
} from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card, { CardHeader, CardBody } from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { formatCurrency } from '../utils/helpers';

/**
 * Payment page
 * UI for processing service payment
 * No actual payment gateway integration
 */
const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get booking data from location state (in real app, this would come from route params or API)
  const bookingData = location.state || {
    serviceType: 'Oil Change',
    vehicle: 'Toyota Camry 2020',
    date: '2024-01-20',
    time: '10:00 AM',
    location: 'At Service Shop',
    address: '123 Auto Service Lane, City, State 12345',
    estimatedCost: 45.99,
  };

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });
  const [billingAddress, setBillingAddress] = useState({
    sameAsService: true,
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState({});

  // Payment method options
  const paymentMethods = [
    { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
    { id: 'paypal', label: 'PayPal', icon: Wallet },
    { id: 'bank', label: 'Bank Transfer', icon: Building2 },
  ];

  // Calculate totals
  const subtotal = bookingData.estimatedCost || 0;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  // Handle payment method change
  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
    setErrors({});
  };

  // Handle card input change
  const handleCardChange = (field, value) => {
    // Format card number with spaces
    if (field === 'cardNumber') {
      value = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      if (value.length > 19) return; // Max 16 digits + 3 spaces
    }
    
    // Format expiry date (MM/YY)
    if (field === 'expiryDate') {
      value = value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
      }
      if (value.length > 5) return;
    }
    
    // Format CVV (3-4 digits only)
    if (field === 'cvv') {
      value = value.replace(/\D/g, '').substring(0, 4);
    }

    setCardData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear error
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  // Handle billing address change
  const handleBillingChange = (field, value) => {
    setBillingAddress(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (paymentMethod === 'card') {
      if (!cardData.cardNumber || cardData.cardNumber.replace(/\s/g, '').length < 16) {
        newErrors.cardNumber = 'Please enter a valid card number';
      }
      if (!cardData.cardName) {
        newErrors.cardName = 'Please enter cardholder name';
      }
      if (!cardData.expiryDate || cardData.expiryDate.length < 5) {
        newErrors.expiryDate = 'Please enter expiry date (MM/YY)';
      }
      if (!cardData.cvv || cardData.cvv.length < 3) {
        newErrors.cvv = 'Please enter CVV';
      }
    }

    if (!billingAddress.sameAsService) {
      if (!billingAddress.address) newErrors.billingAddress = 'Please enter billing address';
      if (!billingAddress.city) newErrors.billingCity = 'Please enter city';
      if (!billingAddress.state) newErrors.billingState = 'Please enter state';
      if (!billingAddress.zipCode) newErrors.billingZip = 'Please enter zip code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle payment submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      alert(`Payment successful!\n\nAmount: ${formatCurrency(total)}\nMethod: ${paymentMethods.find(m => m.id === paymentMethod)?.label}\n\nYour service booking has been confirmed.`);
      navigate('/dashboard/customer');
    }, 2000);
  };

  return (
    <DashboardLayout 
      role="customer" 
      userName="John Smith" 
      userEmail="john.smith@email.com"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ChevronLeft size={20} />
            <span>Back</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Complete Payment</h1>
          <p className="text-gray-600 mt-1">Secure payment processing for your service booking</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Method Selection */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-gray-900">Payment Method</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-3">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    const isSelected = paymentMethod === method.id;
                    
                    return (
                      <button
                        key={method.id}
                        onClick={() => handlePaymentMethodChange(method.id)}
                        className={`w-full p-4 border-2 rounded-lg transition-all duration-200 text-left ${
                          isSelected
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-200 hover:border-gray-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${
                            isSelected ? 'bg-primary-600' : 'bg-gray-100'
                          }`}>
                            <Icon 
                              size={24} 
                              className={isSelected ? 'text-white' : 'text-gray-600'} 
                            />
                          </div>
                          <span className="font-medium text-gray-900">{method.label}</span>
                          {isSelected && (
                            <CheckCircle className="ml-auto text-primary-600" size={20} />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </CardBody>
            </Card>

            {/* Card Payment Form */}
            {paymentMethod === 'card' && (
              <Card>
                <CardHeader>
                  <h2 className="text-lg font-semibold text-gray-900">Card Details</h2>
                </CardHeader>
                <CardBody>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      label="Card Number"
                      type="text"
                      value={cardData.cardNumber}
                      onChange={(e) => handleCardChange('cardNumber', e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      error={errors.cardNumber}
                      maxLength={19}
                    />

                    <Input
                      label="Cardholder Name"
                      type="text"
                      value={cardData.cardName}
                      onChange={(e) => handleCardChange('cardName', e.target.value)}
                      placeholder="John Doe"
                      error={errors.cardName}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Expiry Date"
                        type="text"
                        value={cardData.expiryDate}
                        onChange={(e) => handleCardChange('expiryDate', e.target.value)}
                        placeholder="MM/YY"
                        error={errors.expiryDate}
                        maxLength={5}
                      />
                      <Input
                        label="CVV"
                        type="text"
                        value={cardData.cvv}
                        onChange={(e) => handleCardChange('cvv', e.target.value)}
                        placeholder="123"
                        error={errors.cvv}
                        maxLength={4}
                      />
                    </div>
                  </form>
                </CardBody>
              </Card>
            )}

            {/* PayPal Payment */}
            {paymentMethod === 'paypal' && (
              <Card>
                <CardBody>
                  <div className="text-center py-8">
                    <Wallet className="mx-auto mb-4 text-primary-600" size={48} />
                    <p className="text-gray-600 mb-4">
                      You will be redirected to PayPal to complete your payment
                    </p>
                    <Button variant="outline" className="w-full sm:w-auto">
                      Continue with PayPal
                    </Button>
                  </div>
                </CardBody>
              </Card>
            )}

            {/* Bank Transfer */}
            {paymentMethod === 'bank' && (
              <Card>
                <CardBody>
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">Bank Transfer Details</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Account Name:</span>
                          <span className="font-medium text-gray-900">ReviveRide Services</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Account Number:</span>
                          <span className="font-medium text-gray-900">1234567890</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Routing Number:</span>
                          <span className="font-medium text-gray-900">987654321</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Bank Name:</span>
                          <span className="font-medium text-gray-900">First National Bank</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Please include your booking reference in the transfer notes. 
                      Payment confirmation may take 1-2 business days.
                    </p>
                  </div>
                </CardBody>
              </Card>
            )}

            {/* Billing Address */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-gray-900">Billing Address</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={billingAddress.sameAsService}
                      onChange={(e) => handleBillingChange('sameAsService', e.target.checked)}
                      className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">
                      Same as service location
                    </span>
                  </label>

                  {!billingAddress.sameAsService && (
                    <div className="space-y-4 pt-4 border-t border-gray-200">
                      <Input
                        label="Street Address"
                        value={billingAddress.address}
                        onChange={(e) => handleBillingChange('address', e.target.value)}
                        error={errors.billingAddress}
                        placeholder="123 Main Street"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="City"
                          value={billingAddress.city}
                          onChange={(e) => handleBillingChange('city', e.target.value)}
                          error={errors.billingCity}
                          placeholder="City"
                        />
                        <Input
                          label="State"
                          value={billingAddress.state}
                          onChange={(e) => handleBillingChange('state', e.target.value)}
                          error={errors.billingState}
                          placeholder="State"
                        />
                      </div>
                      <Input
                        label="Zip Code"
                        value={billingAddress.zipCode}
                        onChange={(e) => handleBillingChange('zipCode', e.target.value)}
                        error={errors.billingZip}
                        placeholder="12345"
                      />
                    </div>
                  )}
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Sidebar - Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <h2 className="text-lg font-semibold text-gray-900">Order Summary</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  {/* Service Details */}
                  <div className="space-y-3 pb-4 border-b border-gray-200">
                    <div>
                      <h3 className="font-semibold text-gray-900">{bookingData.serviceType}</h3>
                      <p className="text-sm text-gray-600 mt-1">{bookingData.vehicle}</p>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar size={14} />
                        <span>{bookingData.date} at {bookingData.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin size={14} />
                        <span className="text-xs">{bookingData.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-2 pb-4 border-b border-gray-200">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="text-gray-900">{formatCurrency(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Tax (8%)</span>
                      <span className="text-gray-900">{formatCurrency(tax)}</span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-bold text-primary-600">
                      {formatCurrency(total)}
                    </span>
                  </div>

                  {/* Security Badge */}
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Lock size={16} className="text-primary-600" />
                      <span>Secure payment</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                      <Shield size={16} className="text-primary-600" />
                      <span>SSL encrypted</span>
                    </div>
                  </div>

                  {/* Confirm Payment Button */}
                  <Button
                    onClick={handleSubmit}
                    disabled={isProcessing || (paymentMethod === 'card' && !validateForm())}
                    className="w-full mt-6"
                    size="lg"
                  >
                    {isProcessing ? (
                      <>
                        <span className="animate-spin mr-2">⏳</span>
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock size={20} className="mr-2" />
                        Confirm Payment
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-gray-500 mt-2">
                    By confirming, you agree to our Terms of Service and Privacy Policy
                  </p>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Payment;

