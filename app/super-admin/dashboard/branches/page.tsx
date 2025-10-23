'use client';

import { useState } from 'react';

interface Branch {
  id: string;
  name: string;
  location: string;
  email: string;
  phone: string;
  admins: number;
  staff: number;
  tickets: number;
  openTickets: number;
  status: 'ACTIVE' | 'INACTIVE';
}

export default function Branches() {
  const [branches, setBranches] = useState<Branch[]>([
    {
      id: '1',
      name: 'Kitengela',
      location: 'Kitengela Town, Kajiado County',
      email: 'kitengela@bristol.com',
      phone: '+254 700 123 456',
      admins: 3,
      staff: 12,
      tickets: 45,
      openTickets: 12,
      status: 'ACTIVE'
    },
    {
      id: '2',
      name: 'Fedha',
      location: 'Fedha Estate, Embakasi',
      email: 'fedha@bristol.com',
      phone: '+254 700 123 457',
      admins: 2,
      staff: 8,
      tickets: 32,
      openTickets: 8,
      status: 'ACTIVE'
    },
    {
      id: '3',
      name: 'Tassia',
      location: 'Tassia Estate, Embakasi',
      email: 'tassia@bristol.com',
      phone: '+254 700 123 458',
      admins: 2,
      staff: 10,
      tickets: 38,
      openTickets: 15,
      status: 'ACTIVE'
    },
    {
      id: '4',
      name: 'Utawala',
      location: 'Utawala Shopping Center',
      email: 'utawala@bristol.com',
      phone: '+254 700 123 459',
      admins: 3,
      staff: 9,
      tickets: 41,
      openTickets: 18,
      status: 'ACTIVE'
    },
    {
      id: '5',
      name: 'Machakos',
      location: 'Machakos Town Center',
      email: 'machakos@bristol.com',
      phone: '+254 700 123 460',
      admins: 2,
      staff: 6,
      tickets: 28,
      openTickets: 14,
      status: 'ACTIVE'
    }
  ]);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newBranch, setNewBranch] = useState({
    name: '',
    location: '',
    email: '',
    phone: ''
  });

  const handleEditBranch = () => {
    if (editingBranch) {
      setBranches(branches.map(branch => 
        branch.id === editingBranch.id ? editingBranch : branch
      ));
      setEditingBranch(null);
      setShowEditModal(false);
    }
  };

  const handleAddBranch = () => {
    const branch: Branch = {
      id: Date.now().toString(),
      name: newBranch.name,
      location: newBranch.location,
      email: newBranch.email,
      phone: newBranch.phone,
      admins: 0,
      staff: 0,
      tickets: 0,
      openTickets: 0,
      status: 'ACTIVE'
    };
    
    setBranches([...branches, branch]);
    setNewBranch({ name: '', location: '', email: '', phone: '' });
    setShowAddModal(false);
  };

  const handleToggleStatus = (branchId: string) => {
    setBranches(branches.map(branch => 
      branch.id === branchId 
        ? { ...branch, status: branch.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' }
        : branch
    ));
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Branches</h1>
            <p className="text-gray-600 mt-1">Manage all Bristol Park Hospital branches</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 cursor-pointer whitespace-nowrap"
          >
            <i className="ri-add-line w-4 h-4 flex items-center justify-center"></i>
            <span>Add Branch</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {branches.map((branch) => (
          <div key={branch.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{branch.name}</h3>
                <p className="text-sm text-gray-600">{branch.location}</p>
              </div>
              <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                branch.status === 'ACTIVE' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {branch.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <i className="ri-mail-line w-4 h-4 flex items-center justify-center mr-2"></i>
                <span>{branch.email}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <i className="ri-phone-line w-4 h-4 flex items-center justify-center mr-2"></i>
                <span>{branch.phone}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-lg font-bold text-blue-600">{branch.admins}</div>
                <div className="text-xs text-blue-600">Admins</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-lg font-bold text-green-600">{branch.staff}</div>
                <div className="text-xs text-green-600">Staff</div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-lg font-bold text-purple-600">{branch.tickets}</div>
                <div className="text-xs text-purple-600">Total Tickets</div>
              </div>
              <div className="text-center p-3 bg-red-50 rounded-lg">
                <div className="text-lg font-bold text-red-600">{branch.openTickets}</div>
                <div className="text-xs text-red-600">Open Tickets</div>
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => {
                  setEditingBranch(branch);
                  setShowEditModal(true);
                }}
                className="flex-1 px-3 py-2 bg-cyan-100 text-cyan-700 rounded-lg text-sm hover:bg-cyan-200 cursor-pointer whitespace-nowrap"
              >
                <i className="ri-edit-line mr-1"></i>Edit
              </button>
              <button
                onClick={() => handleToggleStatus(branch.id)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm cursor-pointer whitespace-nowrap ${
                  branch.status === 'ACTIVE'
                    ? 'bg-red-100 text-red-700 hover:bg-red-200'
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                }`}
              >
                <i className={`${branch.status === 'ACTIVE' ? 'ri-pause-line' : 'ri-play-line'} mr-1`}></i>
                {branch.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Add New Branch</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Branch Name</label>
                  <input
                    type="text"
                    value={newBranch.name}
                    onChange={(e) => setNewBranch({...newBranch, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
                    placeholder="Enter branch name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={newBranch.location}
                    onChange={(e) => setNewBranch({...newBranch, location: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
                    placeholder="Enter branch location"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={newBranch.email}
                    onChange={(e) => setNewBranch({...newBranch, email: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
                    placeholder="Enter email address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    value={newBranch.phone}
                    onChange={(e) => setNewBranch({...newBranch, phone: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddBranch}
                  className="flex-1 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 cursor-pointer whitespace-nowrap"
                >
                  Add Branch
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showEditModal && editingBranch && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Edit Branch</h3>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Branch Name</label>
                  <input
                    type="text"
                    value={editingBranch.name}
                    onChange={(e) => setEditingBranch({...editingBranch, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={editingBranch.location}
                    onChange={(e) => setEditingBranch({...editingBranch, location: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={editingBranch.email}
                    onChange={(e) => setEditingBranch({...editingBranch, email: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    value={editingBranch.phone}
                    onChange={(e) => setEditingBranch({...editingBranch, phone: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEditBranch}
                  className="flex-1 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 cursor-pointer whitespace-nowrap"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}