
'use client';

import { useState } from 'react';
import Pagination from '../../../components/Pagination';

interface Department {
  id: string;
  name: string;
  description: string;
  head: string;
  staff_count: number;
  active_tickets: number;
  resolved_tickets: number;
  created_at: string;
  status: 'active' | 'inactive';
}

export default function AdminDepartments() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [departments, setDepartments] = useState<Department[]>([
    {
      id: 'DEPT-001',
      name: 'IT Support',
      description: 'Technical support for computers, networks, and software systems',
      head: 'Mike Chen',
      staff_count: 8,
      active_tickets: 12,
      resolved_tickets: 145,
      created_at: '2024-01-01T00:00:00Z',
      status: 'active'
    },
    {
      id: 'DEPT-002',
      name: 'Facilities',
      description: 'Building maintenance, HVAC, and infrastructure management',
      head: 'David Kim',
      staff_count: 6,
      active_tickets: 8,
      resolved_tickets: 89,
      created_at: '2024-01-01T00:00:00Z',
      status: 'active'
    },
    {
      id: 'DEPT-003',
      name: 'Biomedical',
      description: 'Medical equipment maintenance and calibration',
      head: 'Dr. Emily Chen',
      staff_count: 4,
      active_tickets: 5,
      resolved_tickets: 67,
      created_at: '2024-01-01T00:00:00Z',
      status: 'active'
    },
    {
      id: 'DEPT-004',
      name: 'Security',
      description: 'Physical security, access control, and surveillance systems',
      head: 'James Wilson',
      staff_count: 12,
      active_tickets: 3,
      resolved_tickets: 34,
      created_at: '2024-01-01T00:00:00Z',
      status: 'active'
    },
    {
      id: 'DEPT-005',
      name: 'Housekeeping',
      description: 'Cleaning services and sanitation management',
      head: 'Maria Santos',
      staff_count: 15,
      active_tickets: 7,
      resolved_tickets: 123,
      created_at: '2024-01-01T00:00:00Z',
      status: 'active'
    }
  ]);

  const filteredDepartments = departments.filter(dept =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.head.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredDepartments.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedDepartments = filteredDepartments.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  const handleCreateDepartment = (formData: any) => {
    const newDepartment: Department = {
      id: `DEPT-${String(departments.length + 1).padStart(3, '0')}`,
      name: formData.name,
      description: formData.description,
      head: formData.head,
      staff_count: 0,
      active_tickets: 0,
      resolved_tickets: 0,
      created_at: new Date().toISOString(),
      status: 'active'
    };
    setDepartments([...departments, newDepartment]);
    setShowCreateModal(false);
  };

  const handleEditDepartment = (formData: any) => {
    if (!editingDepartment) return;
    
    setDepartments(departments.map(dept =>
      dept.id === editingDepartment.id
        ? { ...dept, ...formData }
        : dept
    ));
    setEditingDepartment(null);
  };

  const handleDeleteDepartment = (departmentId: string) => {
    if (confirm('Are you sure you want to delete this department?')) {
      setDepartments(departments.filter(dept => dept.id !== departmentId));
    }
  };

  const toggleDepartmentStatus = (departmentId: string) => {
    setDepartments(departments.map(dept =>
      dept.id === departmentId
        ? { ...dept, status: dept.status === 'active' ? 'inactive' : 'active' }
        : dept
    ));
  };

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Department Management</h1>
          <p className="text-gray-600 mt-1">Manage departments and their assignments</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-blue-800 transition-all duration-200 flex items-center whitespace-nowrap cursor-pointer"
        >
          <i className="ri-add-line mr-2"></i>
          Add Department
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="relative max-w-md">
          <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          <input
            type="text"
            placeholder="Search departments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
        </div>
      </div>

      {/* Departments Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {paginatedDepartments.map((department) => (
            <div key={department.id} className="bg-gray-50 rounded-xl border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className="ri-building-line text-blue-600 text-xl"></i>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-semibold text-gray-900">{department.name}</h3>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      department.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {department.status.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setEditingDepartment(department)}
                    className="p-2 text-gray-400 hover:text-blue-600 cursor-pointer"
                  >
                    <i className="ri-edit-line w-4 h-4 flex items-center justify-center"></i>
                  </button>
                  <button
                    onClick={() => toggleDepartmentStatus(department.id)}
                    className="p-2 text-gray-400 hover:text-yellow-600 cursor-pointer"
                  >
                    <i className="ri-toggle-line w-4 h-4 flex items-center justify-center"></i>
                  </button>
                  <button
                    onClick={() => handleDeleteDepartment(department.id)}
                    className="p-2 text-gray-400 hover:text-red-600 cursor-pointer"
                  >
                    <i className="ri-delete-bin-line w-4 h-4 flex items-center justify-center"></i>
                  </button>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4">{department.description}</p>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Department Head</span>
                  <span className="text-sm font-medium text-gray-900">{department.head}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Staff Members</span>
                  <span className="text-sm font-medium text-gray-900">{department.staff_count}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Active Tickets</span>
                  <span className="text-sm font-medium text-red-600">{department.active_tickets}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Resolved Tickets</span>
                  <span className="text-sm font-medium text-green-600">{department.resolved_tickets}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Success Rate</span>
                  <span className="font-medium text-green-600">
                    {department.active_tickets + department.resolved_tickets > 0 
                      ? Math.round((department.resolved_tickets / (department.active_tickets + department.resolved_tickets)) * 100)
                      : 0}%
                  </span>
                </div>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full"
                    style={{ 
                      width: `${department.active_tickets + department.resolved_tickets > 0 
                        ? (department.resolved_tickets / (department.active_tickets + department.resolved_tickets)) * 100
                        : 0}%` 
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {filteredDepartments.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            itemsPerPage={itemsPerPage}
            totalItems={filteredDepartments.length}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        )}
      </div>

      {/* Create Department Modal */}
      {showCreateModal && (
        <DepartmentModal
          title="Add New Department"
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreateDepartment}
        />
      )}

      {/* Edit Department Modal */}
      {editingDepartment && (
        <DepartmentModal
          title="Edit Department"
          department={editingDepartment}
          onClose={() => setEditingDepartment(null)}
          onSubmit={handleEditDepartment}
        />
      )}
    </div>
  );
}

function DepartmentModal({ 
  title, 
  department, 
  onClose, 
  onSubmit 
}: { 
  title: string;
  department?: Department;
  onClose: () => void;
  onSubmit: (data: any) => void;
}) {
  const [formData, setFormData] = useState({
    name: department?.name || '',
    description: department?.description || '',
    head: department?.head || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <i className="ri-close-line w-5 h-5 flex items-center justify-center"></i>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department Head
              </label>
              <input
                type="text"
                value={formData.head}
                onChange={(e) => setFormData({ ...formData, head: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                required
              />
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer whitespace-nowrap"
              >
                {department ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
