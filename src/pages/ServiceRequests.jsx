import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Edit, Trash2 } from 'lucide-react';
import Card, { CardHeader, CardBody } from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import Modal from '../components/Modal';
import Input from '../components/Input';
import Select from '../components/Select';
import { serviceRequests, serviceTypes, statusOptions, priorities } from '../data/mockData';
import { formatCurrency, formatDate } from '../utils/helpers';

/**
 * Service Requests page - Manage all service bookings
 */
const ServiceRequests = () => {
  const [requests, setRequests] = useState(serviceRequests);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // Filter requests
  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.vehicleModel.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.serviceType.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });
  
  // Handle status update
  const handleStatusUpdate = (id, newStatus) => {
    setRequests(
      requests.map((req) =>
        req.id === id ? { ...req, status: newStatus } : req
      )
    );
  };
  
  // Handle delete
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this service request?')) {
      setRequests(requests.filter((req) => req.id !== id));
    }
  };
  
  // Open edit modal
  const openEditModal = (request) => {
    setSelectedRequest(request);
    setIsModalOpen(true);
  };
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Service Requests</h1>
          <p className="text-gray-600 mt-1">Manage all service bookings and appointments</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={20} className="mr-2" />
          New Request
        </Button>
      </div>
      
      {/* Filters */}
      <Card>
        <CardBody>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search requests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <Select
              label=""
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Status' },
                ...statusOptions.map((status) => ({
                  value: status,
                  label: status.charAt(0).toUpperCase() + status.slice(1),
                })),
              ]}
              className="sm:w-48"
            />
          </div>
        </CardBody>
      </Card>
      
      {/* Requests Table */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-gray-900">
            All Requests ({filteredRequests.length})
          </h2>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Customer</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Vehicle</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Service</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Date & Time</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Priority</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Cost</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="py-8 text-center text-gray-500">
                      No service requests found
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map((request) => (
                    <tr
                      key={request.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{request.id}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{request.customerName}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{request.vehicleModel}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{request.serviceType}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">
                        {formatDate(request.scheduledDate)} {request.scheduledTime}
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="status" type={request.status} />
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="priority" type={request.priority} />
                      </td>
                      <td className="py-3 px-4 text-sm font-medium text-gray-900 text-right">
                        {formatCurrency(request.estimatedCost)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(request)}
                            className="p-1 text-gray-600 hover:text-primary-600 transition-colors"
                            aria-label="Edit"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(request.id)}
                            className="p-1 text-gray-600 hover:text-red-600 transition-colors"
                            aria-label="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
      
      {/* Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedRequest(null);
        }}
        title={selectedRequest ? 'Edit Service Request' : 'Create New Service Request'}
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
          <Input label="Customer Name" defaultValue={selectedRequest?.customerName || ''} />
          <Input label="Vehicle Model" defaultValue={selectedRequest?.vehicleModel || ''} />
          <Select
            label="Service Type"
            options={serviceTypes.map((type) => ({ value: type, label: type }))}
            defaultValue={selectedRequest?.serviceType || ''}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Scheduled Date" type="date" defaultValue={selectedRequest?.scheduledDate || ''} />
            <Input label="Scheduled Time" type="time" defaultValue={selectedRequest?.scheduledTime || ''} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Status"
              options={statusOptions.map((status) => ({
                value: status,
                label: status.charAt(0).toUpperCase() + status.slice(1),
              }))}
              defaultValue={selectedRequest?.status || 'pending'}
            />
            <Select
              label="Priority"
              options={priorities.map((priority) => ({
                value: priority,
                label: priority.charAt(0).toUpperCase() + priority.slice(1),
              }))}
              defaultValue={selectedRequest?.priority || 'normal'}
            />
          </div>
          <Input
            label="Estimated Cost"
            type="number"
            step="0.01"
            defaultValue={selectedRequest?.estimatedCost || ''}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows="3"
              defaultValue={selectedRequest?.description || ''}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ServiceRequests;

