import React, { useState, useEffect } from 'react';
import { Car, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import Card, { CardHeader, CardBody } from './Card';
import Button from './Button';
import EmptyState from './common/EmptyState';

/**
 * All Vehicles component
 * Fetches 20 cars from a public API and displays them
 * Includes loading and error handling
 */
const AllVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch vehicles from public API
  const fetchVehicles = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Using a free public cars API
      // This API provides car makes - we'll use it to generate vehicle data
      // In production, replace with your actual vehicles API endpoint
      const response = await fetch('https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/car?format=json', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Transform API data to vehicle format
      // Get first 20 makes and create vehicle objects
      const makes = data.Results?.slice(0, 20) || [];
      
      // Vehicle models mapping for realistic data
      const modelMap = {
        'TOYOTA': ['Camry', 'Corolla', 'RAV4', 'Highlander', 'Prius'],
        'HONDA': ['Civic', 'Accord', 'CR-V', 'Pilot', 'Odyssey'],
        'FORD': ['F-150', 'Mustang', 'Explorer', 'Escape', 'Edge'],
        'CHEVROLET': ['Silverado', 'Equinox', 'Malibu', 'Tahoe', 'Traverse'],
        'BMW': ['3 Series', '5 Series', 'X3', 'X5', 'X1'],
        'MERCEDES-BENZ': ['C-Class', 'E-Class', 'GLC', 'GLE', 'A-Class'],
        'AUDI': ['A4', 'A6', 'Q5', 'Q7', 'A3'],
        'VOLKSWAGEN': ['Jetta', 'Passat', 'Tiguan', 'Atlas', 'Golf'],
        'NISSAN': ['Altima', 'Sentra', 'Rogue', 'Pathfinder', 'Maxima'],
        'HYUNDAI': ['Elantra', 'Sonata', 'Tucson', 'Santa Fe', 'Kona'],
      };
      
      // Create vehicle objects from the makes data
      const vehiclesData = makes.map((make, index) => {
        const makeName = make.Make_Name || 'Unknown';
        const makeKey = makeName.toUpperCase().replace(/[^A-Z0-9]/g, '');
        const models = modelMap[makeKey] || [`${makeName} Model ${(index % 5) + 1}`];
        const model = models[index % models.length];
        
        return {
          id: `V${String(index + 1).padStart(3, '0')}`,
          make: makeName,
          model: model,
          year: 2020 + (index % 5), // Years from 2020-2024
          color: ['Black', 'White', 'Silver', 'Red', 'Blue', 'Gray', 'Green'][index % 7],
          mileage: Math.floor(Math.random() * 50000) + 10000,
          licensePlate: `${String.fromCharCode(65 + (index % 26))}${String.fromCharCode(65 + ((index + 1) % 26))}-${Math.floor(Math.random() * 9000) + 1000}`,
          vin: `1HGBH41JXMN${String(index).padStart(6, '0')}`,
          customerName: `Customer ${index + 1}`,
          lastServiceDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          nextServiceDue: new Date(Date.now() + Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        };
      });
      
      setVehicles(vehiclesData);
    } catch (err) {
      console.error('Error fetching vehicles:', err);
      
      // Fallback: Use mock data if API fails
      const mockVehicles = Array.from({ length: 20 }, (_, index) => {
        const makes = ['Toyota', 'Honda', 'Ford', 'Chevrolet', 'BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen', 'Nissan', 'Hyundai', 'Kia', 'Mazda', 'Subaru', 'Jeep', 'Ram', 'GMC', 'Lexus', 'Acura', 'Infiniti', 'Cadillac'];
        const models = [
          ['Camry', 'Corolla', 'RAV4'], ['Civic', 'Accord', 'CR-V'], ['F-150', 'Mustang', 'Explorer'],
          ['Silverado', 'Equinox', 'Malibu'], ['3 Series', '5 Series', 'X3'], ['C-Class', 'E-Class', 'GLC'],
          ['A4', 'A6', 'Q5'], ['Jetta', 'Passat', 'Tiguan'], ['Altima', 'Sentra', 'Rogue'], ['Elantra', 'Sonata', 'Tucson'],
          ['Forte', 'Optima', 'Sportage'], ['Mazda3', 'CX-5', 'CX-9'], ['Outback', 'Forester', 'Crosstrek'],
          ['Wrangler', 'Grand Cherokee', 'Cherokee'], ['1500', '2500', '3500'], ['Sierra', 'Yukon', 'Acadia'],
          ['ES', 'RX', 'NX'], ['TLX', 'RDX', 'MDX'], ['Q50', 'Q60', 'QX50'], ['XT5', 'XT6', 'Escalade']
        ];
        
        const makeIndex = index % makes.length;
        return {
          id: `V${String(index + 1).padStart(3, '0')}`,
          make: makes[makeIndex],
          model: models[makeIndex][index % models[makeIndex].length],
          year: 2020 + (index % 5),
          color: ['Black', 'White', 'Silver', 'Red', 'Blue', 'Gray', 'Green'][index % 7],
          mileage: Math.floor(Math.random() * 50000) + 10000,
          licensePlate: `${String.fromCharCode(65 + (index % 26))}${String.fromCharCode(65 + ((index + 1) % 26))}-${Math.floor(Math.random() * 9000) + 1000}`,
          vin: `1HGBH41JXMN${String(index).padStart(6, '0')}`,
          customerName: `Customer ${index + 1}`,
          lastServiceDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          nextServiceDue: new Date(Date.now() + Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        };
      });
      
      setVehicles(mockVehicles);
      setError('Using fallback data. API connection failed. Click refresh to retry.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  // Handle retry
  const handleRetry = () => {
    fetchVehicles();
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <Car className="text-primary-600" size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">All Vehicles</h2>
              <p className="text-sm text-gray-600">Fetched from public API</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRetry}
            disabled={loading}
            className="flex items-center gap-2"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardBody>
        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="text-primary-600 animate-spin mb-4" size={48} />
            <p className="text-gray-600">Loading vehicles...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="text-yellow-600 flex-shrink-0 mt-0.5" size={20} />
            <div className="flex-1">
              <p className="text-sm font-medium text-yellow-800">Notice</p>
              <p className="text-sm text-yellow-700 mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Vehicles Grid */}
        {!loading && vehicles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {vehicles.map((vehicle) => (
              <Card key={vehicle.id} hover className="border border-gray-200">
                <CardBody>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-primary-50 rounded-lg">
                        <Car className="text-primary-600" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {vehicle.year} {vehicle.make} {vehicle.model}
                        </h3>
                        <p className="text-sm text-gray-600">{vehicle.licensePlate}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Owner:</span>
                      <span className="font-medium text-gray-900">{vehicle.customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Color:</span>
                      <span className="font-medium text-gray-900">{vehicle.color}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Mileage:</span>
                      <span className="font-medium text-gray-900">
                        {vehicle.mileage.toLocaleString()} miles
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">VIN:</span>
                      <span className="font-medium text-gray-900 font-mono text-xs">
                        {vehicle.vin}
                      </span>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && vehicles.length === 0 && !error && (
          <EmptyState
            message="No vehicles found"
            description="Unable to fetch vehicles at this time"
            icon={Car}
          />
        )}
      </CardBody>
    </Card>
  );
};

export default AllVehicles;

