import React, { useState } from 'react';
import { Plus, Search, Car, Edit, Trash2, Calendar } from 'lucide-react';
import Card, { CardHeader, CardBody } from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Input from '../components/Input';
import { vehicles } from '../data/mockData';
import { formatDate } from '../utils/helpers';

/**
 * Vehicles page - Manage all registered vehicles
 */
const Vehicles = () => {
  const [vehicleList, setVehicleList] = useState(vehicles);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filter vehicles
  const filteredVehicles = vehicleList.filter((vehicle) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      vehicle.licensePlate.toLowerCase().includes(searchLower) ||
      vehicle.make.toLowerCase().includes(searchLower) ||
      vehicle.model.toLowerCase().includes(searchLower) ||
      vehicle.customerName.toLowerCase().includes(searchLower) ||
      vehicle.vin.toLowerCase().includes(searchLower)
    );
  });
  
  // Handle delete
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      setVehicleList(vehicleList.filter((v) => v.id !== id));
    }
  };
  
  // Open edit modal
  const openEditModal = (vehicle) => {
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vehicles</h1>
          <p className="text-gray-600 mt-1">Manage all registered vehicles</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={20} className="mr-2" />
          Add Vehicle
        </Button>
      </div>
      
      {/* Search */}
      <Card>
        <CardBody>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by license plate, make, model, customer, or VIN..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </CardBody>
      </Card>
      
      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVehicles.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No vehicles found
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
                      onClick={() => openEditModal(vehicle)}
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
                </div>
              </CardBody>
            </Card>
          ))
        )}
      </div>
      
      {/* Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedVehicle(null);
        }}
        title={selectedVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsModalOpen(false)}>Save</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Make" defaultValue={selectedVehicle?.make || ''} />
            <Input label="Model" defaultValue={selectedVehicle?.model || ''} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Year" type="number" defaultValue={selectedVehicle?.year || ''} />
            <Input label="Color" defaultValue={selectedVehicle?.color || ''} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="License Plate" defaultValue={selectedVehicle?.licensePlate || ''} />
            <Input label="VIN" defaultValue={selectedVehicle?.vin || ''} />
          </div>
          <Input
            label="Mileage"
            type="number"
            defaultValue={selectedVehicle?.mileage || ''}
          />
          <Input
            label="Customer Name"
            defaultValue={selectedVehicle?.customerName || ''}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Last Service Date"
              type="date"
              defaultValue={selectedVehicle?.lastServiceDate || ''}
            />
            <Input
              label="Next Service Due"
              type="date"
              defaultValue={selectedVehicle?.nextServiceDue || ''}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Vehicles;

