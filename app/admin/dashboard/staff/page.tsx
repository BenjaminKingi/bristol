'use client';

import { useState } from 'react';
import Pagination from '../../../components/Pagination';

interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  phone: string;
  branch: string;
  status: 'active' | 'inactive';
  tickets_assigned: number;
  tickets_resolved: number;
  joined_date: string;
  last_active: string;
}

export default function AdminStaff() {
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [staffMembers, setStaffMembers] = useState<StaffMember[]>([
    {
      id: 'STF-001',
      name: 'Mike Chen',
      email: 'mike.chen@bristolpark.com',
      role: 'IT Specialist',
      department: 'IT Support',
      phone: '+254 712 345 678',
      branch: 'Kitengela',
      status: 'active',
      tickets_assigned: 15,
      tickets_resolved: 142,
      joined_date: '2023-06-15',
      last_active: '2024-01-16T14:30:00Z'
    },
    {
      id: 'STF-002',
      name: 'Alex Rodriguez',
      email: 'alex.rodriguez@bristolpark.com',
      role: 'IT Technician',
      department: 'IT Support',
      phone: '+254 723 456 789',
      branch: 'Kitengela',
      status: 'active',
      tickets_assigned: 8,
      tickets_resolved: 89,
      joined_date: '2023-08-20',
      last_active: '2024-01-16T13:45:00Z'
    },
    {
      id: 'STF-003',
      name: 'David Kim',
      email: 'david.kim@bristolpark.com',
      role: 'Facilities Manager',
      department: 'Facilities',
      phone: '+254 734 567 890',
      branch: 'Kitengela',
      status: 'active',
      tickets_assigned: 12,
      tickets_resolved: 156,
      joined_date: '2023-03-10',
      last_active: '2024-01-16T15:20:00Z'
    },
    {
      id: 'STF-004',
      name: 'Dr. Emily Chen',
      email: 'emily.chen@bristolpark.com',
      role: 'Biomedical Engineer',
      department: 'Biomedical',
      phone: '+254 745 678 901',
      branch: 'Kitengela',
      status: 'active',
      tickets_assigned: 5,
      tickets_resolved: 67,
      joined_date: '2023-01-15',
      last_active: '2024-01-16T12:10:00Z'
    },
    {
      id: 'STF-005',
      name: 'James Wilson',
      email: 'james.wilson@bristolpark.com',
      role: 'Security Supervisor',
      department: 'Security',
      phone: '+254 756 789 012',
      branch: 'Kitengela',
      status: 'inactive',
      tickets_assigned: 0,
      tickets_resolved: 34,
      joined_date: '2023-09-05',
      last_active: '2024-01-10T09:30:00Z'
    }
  ]);

  const departments = ['IT Support', 'Facilities', 'Biomedical', 'Security', 'Housekeeping'];

  const filteredStaff = staffMembers.filter(staff => {
    const matchesSearch = staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         staff.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         staff.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = departmentFilter === 'all' || staff.department === departmentFilter;
    const matchesStatus = statusFilter === 'all' || staff.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const handleCreateStaff = (formData: any) => {
    const newStaff: StaffMember = {
      id: `STF-${String(staffMembers.length + 1).padStart(3, '0')}`,
      ...formData,
      tickets_assigned: 0,
      tickets_resolved: 0,
      joined_date: new Date().toISOString().split('T')[0],
      last_active: new Date().toISOString(),
      status: 'active'
    };
    setStaffMembers([...staffMembers, newStaff]);
    setShowCreateModal(false);
  };

  const handleEditStaff = (formData: any) => {
    if (!editingStaff) return;
    
    setStaffMembers(staffMembers.map(staff =>
      staff.id === editingStaff.id
        ? { ...staff, ...formData }
        : staff
    ));
    setEditingStaff(null);
  };

  const toggleStaffStatus = (staffId: string) => {
    setStaffMembers(staffMembers.map(staff =>
      staff.id === staffId
        ? { ...staff, status: staff.status === 'active' ? 'inactive' : 'active' }
        : staff
    ));
  };

  const handleDeleteStaff = (staffId: string) => {
    if (confirm('Are you sure you want to delete this staff member?')) {
      setStaffMembers(staffMembers.filter(staff => staff.id !== staffId));
    }
  };

  const totalPages = Math.ceil(filteredStaff.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStaff = filteredStaff.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
          <p className="text-gray-600 mt-1">Manage staff members and their assignments</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-blue-800 transition-all duration-200 flex items-center whitespace-nowrap cursor-pointer"
        >
          <i className="ri-add-line mr-2"></i>
          Add Staff Member
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                placeholder="Search staff members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>
          <div>
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Staff Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Staff Member
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role & Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Active
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedStaff.map((staff) => (
                <tr key={staff.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-medium text-sm">
                          {staff.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{staff.name}</div>
                        <div className="text-sm text-gray-500">{staff.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{staff.role}</div>
                    <div className="text-sm text-gray-500">{staff.department}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{staff.email}</div>
                    <div className="text-sm text-gray-500">{staff.phone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      {staff.tickets_resolved} resolved
                    </div>
                    <div className="text-sm text-gray-500">
                      {staff.tickets_assigned} assigned
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      staff.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {staff.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(staff.last_active).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setEditingStaff(staff)}
                        className="text-blue-600 hover:text-blue-900 cursor-pointer"
                      >
                        <i className="ri-edit-line w-4 h-4 flex items-center justify-center"></i>
                      </button>
                      <button
                        onClick={() => toggleStaffStatus(staff.id)}
                        className="text-yellow-600 hover:text-yellow-900 cursor-pointer"
                      >
                        <i className="ri-toggle-line w-4 h-4 flex items-center justify-center"></i>
                      </button>
                      <button
                        onClick={() => handleDeleteStaff(staff.id)}
                        className="text-red-600 hover:text-red-900 cursor-pointer"
                      >
                        <i className="ri-delete-bin-line w-4 h-4 flex items-center justify-center"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredStaff.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            itemsPerPage={itemsPerPage}
            totalItems={filteredStaff.length}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        )}
      </div>

      {/* Create Staff Modal */}
      {showCreateModal && (
        <StaffModal
          title="Add New Staff Member"
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreateStaff}
          departments={departments}
        />
      )}

      {/* Edit Staff Modal */}
      {editingStaff && (
        <StaffModal
          title="Edit Staff Member"
          staff={editingStaff}
          onClose={() => setEditingStaff(null)}
          onSubmit={handleEditStaff}
          departments={departments}
        />
      )}
    </div>
  );
}

// StaffModal component
function StaffModal({ 
  title, 
  staff, 
  onClose, 
  onSubmit,
  departments 
}: { 
  title: string;
  staff?: StaffMember;
  onClose: () => void;
  onSubmit: (data: any) => void;
  departments: string[];
}) {
  const [formData, setFormData] = useState({
    name: staff?.name || '',
    email: staff?.email || '',
    role: staff?.role || '',
    department: staff?.department || '',
    phone: staff?.phone || '',
    branch: staff?.branch || 'Kitengela'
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
                Full Name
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
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role/Position
              </label>
              <input
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department
              </label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
                required
              >
                <option value="">Select Department</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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
                {staff ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
