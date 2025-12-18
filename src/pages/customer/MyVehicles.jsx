import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Car,
  Plus,
  Edit,
  Trash2,
  Calendar,
  Wrench,
  Search,
} from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import SearchBar from '../../components/common/SearchBar';
import Card, { CardHeader, CardBody } from '../../components/Card';
import Button from '../../components/Button';
import { vehicles } from '../../data/mockData';
import { formatDate } from '../../utils/helpers';

/**
 * My Vehicles page
 * Customer page for managing their registered vehicles
 */
const MyVehicles = () => {
  const [vehicleList, setVehicleList] = useState(
    vehicles.filter(v => v.customerId === 'C001')
  );
  const [searchTerm, setSearchTerm] = useState('');

  // Filter vehicles
  const filteredVehicles = vehicleList.filter((vehicle) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      vehicle.licensePlate.toLowerCase().includes(searchLower) ||
      vehicle.make.toLowerCase().includes(searchLower) ||
      vehicle.model.toLowerCase().includes(searchLower) ||
      vehicle.vin.toLowerCase().includes(searchLower)
    );
  });

  // Handle delete
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to remove this vehicle?')) {
      setVehicleList(vehicleList.filter((v) => v.id !== id));
    }
  };

  return (
    <DashboardLayout role="customer" userName="John Smith" userEmail="john.smith@email.com">
      <div className="space-y-6">
        <PageHeader
          title="My Vehicles"
          description="Manage your registered vehicles"
          actions={
            <Button onClick={() => alert('Add vehicle functionality')}>
              <Plus size={16} className="mr-2" />
              Add Vehicle
            </Button>
          }
        />

        <Card>
          <CardBody>
            <SearchBar
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by license plate, make, model, or VIN..."
            />
          </CardBody>
        </Card>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVehicles.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-500">
              <Car className="mx-auto mb-4 text-gray-400" size={48} />
              <p>No vehicles found</p>
              <p className="text-sm mt-2">Add your first vehicle to get started</p>
            </div>
          ) : (
            filteredVehicles.map((vehicle) => (
              <Card key={vehicle.id} hover>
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
                    <div className="flex gap-1">
                      <button
                        onClick={() => alert(`Edit vehicle ${vehicle.id}`)}
                        className="p-1 text-gray-600 hover:text-primary-600 transition-colors"
                        aria-label="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(vehicle.id)}
                        className="p-1 text-gray-600 hover:text-red-600 transition-colors"
                        aria-label="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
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
                    <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                      <span className="text-gray-600 flex items-center gap-1">
                        <Calendar size={14} />
                        Last Service:
                      </span>
                      <span className="font-medium text-gray-900">
                        {formatDate(vehicle.lastServiceDate)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Next Service:</span>
                      <span className="font-medium text-primary-600">
                        {formatDate(vehicle.nextServiceDue)}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-gray-200">
                      <Link to="/dashboard/customer/book-service">
                        <Button variant="outline" size="sm" className="w-full">
                          <Wrench size={14} className="mr-2" />
                          Book Service
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyVehicles;

