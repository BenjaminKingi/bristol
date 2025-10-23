
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Pagination from '../../../components/Pagination';

interface Ticket {
  id: string;
  title: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED' | 'REOPENED';
  branch: string;
  createdBy: string;
  assignedTo: string | null;
  createdAt: string;
  updatedAt: string;
  department: string;
}

export default function ManageTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: 'TKT-001',
      title: 'Network connectivity issues in ICU',
      description: 'Intermittent network drops affecting patient monitoring systems',
      priority: 'CRITICAL',
      status: 'OPEN',
      branch: 'Kitengela',
      createdBy: 'Dr. Sarah Wilson',
      assignedTo: 'Mike Chen',
      createdAt: '2024-01-20T08:30:00Z',
      updatedAt: '2024-01-20T09:15:00Z',
      department: 'IT Support'
    },
    {
      id: 'TKT-002',
      title: 'Air conditioning malfunction in Ward 3',
      description: 'Temperature control not working properly',
      priority: 'HIGH',
      status: 'IN_PROGRESS',
      branch: 'Fedha',
      createdBy: 'Nurse Mary Johnson',
      assignedTo: 'Alex Rodriguez',
      createdAt: '2024-01-20T10:15:00Z',
      updatedAt: '2024-01-20T11:30:00Z',
      department: 'Facilities'
    },
    {
      id: 'TKT-003',
      title: 'X-ray machine calibration needed',
      description: 'Routine maintenance and calibration required',
      priority: 'MEDIUM',
      status: 'CLOSED',
      branch: 'Tassia',
      createdBy: 'Tech John Smith',
      assignedTo: 'David Kim',
      createdAt: '2024-01-19T14:20:00Z',
      updatedAt: '2024-01-20T16:45:00Z',
      department: 'Biomedical'
    },
    {
      id: 'TKT-004',
      title: 'Security camera blind spot in parking',
      description: 'Camera 7 not covering the designated area properly',
      priority: 'LOW',
      status: 'OPEN',
      branch: 'Utawala',
      createdBy: 'Security Guard Paul',
      assignedTo: null,
      createdAt: '2024-01-20T12:00:00Z',
      updatedAt: '2024-01-20T12:00:00Z',
      department: 'Security'
    },
    {
      id: 'TKT-005',
      title: 'Elevator maintenance required',
      description: 'Elevator making unusual noises, needs inspection',
      priority: 'HIGH',
      status: 'REOPENED',
      branch: 'Machakos',
      createdBy: 'Maintenance Staff',
      assignedTo: 'Alex Rodriguez',
      createdAt: '2024-01-18T09:30:00Z',
      updatedAt: '2024-01-20T08:15:00Z',
      department: 'Facilities'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [branchFilter, setBranchFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [selectedTickets, setSelectedTickets] = useState<string[]>([]);
  const [showActionMenu, setShowActionMenu] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const branches = ['Kitengela', 'Fedha', 'Tassia', 'Utawala', 'Machakos'];
  const departments = ['IT Support', 'Facilities', 'Biomedical', 'Security', 'Housekeeping'];
  const statuses = ['OPEN', 'IN_PROGRESS', 'CLOSED', 'REOPENED'];
  const priorities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  const staffMembers = ['Mike Chen', 'Alex Rodriguez', 'David Kim', 'Dr. Emily Chen'];

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch = ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || ticket.priority === priorityFilter;
    const matchesBranch = branchFilter === 'all' || ticket.branch === branchFilter;
    const matchesDepartment = departmentFilter === 'all' || ticket.department === departmentFilter;

    return matchesSearch && matchesStatus && matchesPriority && matchesBranch && matchesDepartment;
  });

  const sortedTickets = [...filteredTickets].sort((a, b) => {
    const priorityOrder = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });

  const totalPages = Math.ceil(sortedTickets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTickets = sortedTickets.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setSelectedTickets([]);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
    setSelectedTickets([]);
  };

  const handleStatusChange = (ticketId: string, status: string) => {
    setTickets(tickets.map(ticket => {
      if (ticket.id === ticketId) {
        return { ...ticket, status: status.toUpperCase() as any, updatedAt: new Date().toISOString() };
      }
      return ticket;
    }));
  };

  const handlePriorityChange = (ticketId: string, priority: string) => {
    setTickets(tickets.map(ticket => {
      if (ticket.id === ticketId) {
        return { ...ticket, priority: priority.toUpperCase() as any, updatedAt: new Date().toISOString() };
      }
      return ticket;
    }));
  };

  const handleAssignmentChange = (ticketId: string, assignee: string) => {
    setTickets(tickets.map(ticket => {
      if (ticket.id === ticketId) {
        return { ...ticket, assignedTo: assignee || null, updatedAt: new Date().toISOString() };
      }
      return ticket;
    }));
  };

  const handleTicketAction = (ticketId: string, action: string, value?: string) => {
    setTickets(tickets.map(ticket => {
      if (ticket.id === ticketId) {
        switch (action) {
          case 'status':
            return { ...ticket, status: value as any, updatedAt: new Date().toISOString() };
          case 'priority':
            return { ...ticket, priority: value as any, updatedAt: new Date().toISOString() };
          case 'assign':
            return { ...ticket, assignedTo: value || null, updatedAt: new Date().toISOString() };
          case 'close':
            return { ...ticket, status: 'CLOSED', updatedAt: new Date().toISOString() };
          case 'reopen':
            return { ...ticket, status: 'REOPENED', updatedAt: new Date().toISOString() };
          default:
            return ticket;
        }
      }
      return ticket;
    }));
    setShowActionMenu(null);
  };

  const handleBulkAction = (action: string) => {
    selectedTickets.forEach(ticketId => {
      switch (action) {
        case 'close':
          handleTicketAction(ticketId, 'close');
          break;
        case 'reopen':
          handleTicketAction(ticketId, 'reopen');
          break;
      }
    });
    setSelectedTickets([]);
  };

  const toggleTicketSelection = (ticketId: string) => {
    setSelectedTickets(prev =>
      prev.includes(ticketId)
        ? prev.filter(id => id !== ticketId)
        : [...prev, ticketId]
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'CRITICAL': return 'bg-red-100 text-red-800';
      case 'HIGH': return 'bg-orange-100 text-orange-800';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
      case 'LOW': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPEN': return 'bg-red-100 text-red-800';
      case 'IN_PROGRESS': return 'bg-yellow-100 text-yellow-800';
      case 'CLOSED': return 'bg-gray-100 text-gray-800';
      case 'REOPENED': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manage Tickets</h1>
        <p className="text-gray-600 mt-1">View and manage all tickets across all branches</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
          <div>
            <div className="relative">
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                placeholder="Search tickets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm pr-8"
            >
              <option value="all">All Status</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm pr-8"
            >
              <option value="all">All Priority</option>
              {priorities.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm pr-8"
            >
              <option value="all">All Branches</option>
              {branches.map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm pr-8"
            >
              <option value="all">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedTickets.length > 0 && (
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <span className="text-sm text-gray-600">
              {selectedTickets.length} ticket(s) selected
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => handleBulkAction('close')}
                className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200 cursor-pointer whitespace-nowrap"
              >
                Close Selected
              </button>
              <button
                onClick={() => handleBulkAction('reopen')}
                className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-lg text-sm hover:bg-cyan-200 cursor-pointer whitespace-nowrap"
              >
                Reopen Selected
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedTickets(paginatedTickets.map(t => t.id));
                      } else {
                        setSelectedTickets([]);
                      }
                    }}
                    className="rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ticket ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Branch
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedTickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={selectedTickets.includes(ticket.id)}
                      onChange={() => toggleTicketSelection(ticket.id)}
                      className="rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
                    />
                  </td>
                  <td className="px-4 py-4 text-sm font-medium text-cyan-600">
                    <Link href={`/super-admin/dashboard/tickets/${ticket.id}`} className="hover:text-cyan-800 cursor-pointer">
                      {ticket.id}
                    </Link>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900 max-w-xs truncate">
                    {ticket.title}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700">
                    {ticket.branch}
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(ticket.status)}`}>
                      {ticket.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700">{ticket.department}</td>
                  <td className="px-4 py-4 text-sm text-gray-700">{ticket.assignedTo || 'Unassigned'}</td>
                  <td className="px-4 py-4 text-sm text-gray-500">
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500">
                    <div className="relative">
                      <button
                        onClick={() => setActiveDropdown(activeDropdown === ticket.id ? null : ticket.id)}
                        className="p-2 text-gray-400 hover:text-gray-600 cursor-pointer"
                      >
                        <i className="ri-more-2-line w-4 h-4 flex items-center justify-center"></i>
                      </button>
                      
                      {activeDropdown === ticket.id && (
                        <div className="absolute right-0 top-0 mt-8 w-56 bg-white border border-gray-300 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
                          {/* View Details */}
                          <div className="p-2 border-b border-gray-100">
                            <Link
                              href={`/super-admin/dashboard/tickets/${ticket.id}`}
                              onClick={() => setActiveDropdown(null)}
                              className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md flex items-center cursor-pointer"
                            >
                              <i className="ri-eye-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                              View Details
                            </Link>
                          </div>

                          {/* Status Actions */}
                          <div className="p-2 border-b border-gray-100">
                            <div className="px-3 py-1 text-xs font-medium text-gray-500 uppercase tracking-wide bg-gray-50 rounded">
                              Change Status
                            </div>
                            {['OPEN', 'IN_PROGRESS', 'CLOSED', 'REOPENED'].map((status) => (
                              <button
                                key={status}
                                onClick={() => {
                                  handleStatusChange(ticket.id, status);
                                  setActiveDropdown(null);
                                }}
                                className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 rounded-md flex items-center cursor-pointer ${
                                  ticket.status === status ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                                }`}
                              >
                                <i className={`mr-2 w-4 h-4 flex items-center justify-center ${
                                  status === 'OPEN' ? 'ri-error-warning-line text-red-500' :
                                  status === 'IN_PROGRESS' ? 'ri-time-line text-yellow-500' :
                                  status === 'CLOSED' ? 'ri-close-line text-gray-500' :
                                  'ri-restart-line text-orange-500'
                                }`}></i>
                                {status.replace('_', ' ')}
                              </button>
                            ))}
                          </div>

                          {/* Priority Actions */}
                          <div className="p-2 border-b border-gray-100">
                            <div className="px-3 py-1 text-xs font-medium text-gray-500 uppercase tracking-wide bg-gray-50 rounded">
                              Set Priority
                            </div>
                            {['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].map((priority) => (
                              <button
                                key={priority}
                                onClick={() => {
                                  handlePriorityChange(ticket.id, priority);
                                  setActiveDropdown(null);
                                }}
                                className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 rounded-md flex items-center cursor-pointer ${
                                  ticket.priority === priority ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                                }`}
                              >
                                <i className={`mr-2 w-4 h-4 flex items-center justify-center ${
                                  priority === 'CRITICAL' ? 'ri-alarm-warning-line text-red-500' :
                                  priority === 'HIGH' ? 'ri-arrow-up-line text-orange-500' :
                                  priority === 'MEDIUM' ? 'ri-subtract-line text-yellow-500' :
                                  'ri-arrow-down-line text-green-500'
                                }`}></i>
                                {priority}
                              </button>
                            ))}
                          </div>

                          {/* Assignment Actions */}
                          <div className="p-2 border-b border-gray-100">
                            <div className="px-3 py-1 text-xs font-medium text-gray-500 uppercase tracking-wide bg-gray-50 rounded">
                              Assign To
                            </div>
                            <button
                              onClick={() => {
                                handleAssignmentChange(ticket.id, '');
                                setActiveDropdown(null);
                              }}
                              className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 rounded-md flex items-center cursor-pointer ${
                                !ticket.assignedTo ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                              }`}
                            >
                              <i className="ri-user-unfollow-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                              Unassigned
                            </button>
                            {staffMembers.map((staff) => (
                              <button
                                key={staff}
                                onClick={() => {
                                  handleAssignmentChange(ticket.id, staff);
                                  setActiveDropdown(null);
                                }}
                                className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 rounded-md flex items-center cursor-pointer ${
                                  ticket.assignedTo === staff ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                                }`}
                              >
                                <i className="ri-user-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                                {staff}
                              </button>
                            ))}
                          </div>

                          {/* Quick Actions */}
                          <div className="p-2">
                            <div className="px-3 py-1 text-xs font-medium text-gray-500 uppercase tracking-wide bg-gray-50 rounded">
                              Quick Actions
                            </div>
                            {ticket.status === 'CLOSED' ? (
                              <button
                                onClick={() => {
                                  handleStatusChange(ticket.id, 'REOPENED');
                                  setActiveDropdown(null);
                                }}
                                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md flex items-center cursor-pointer"
                              >
                                <i className="ri-restart-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                                Reopen Ticket
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  handleStatusChange(ticket.id, 'CLOSED');
                                  setActiveDropdown(null);
                                }}
                                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md flex items-center cursor-pointer"
                              >
                                <i className="ri-close-circle-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                                Close Ticket
                              </button>
                            )}
                            <button
                              onClick={() => {
                                const newPriority = ticket.priority === 'CRITICAL' ? 'HIGH' : 'CRITICAL';
                                handlePriorityChange(ticket.id, newPriority);
                                setActiveDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md flex items-center cursor-pointer"
                            >
                              <i className="ri-arrow-up-down-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                              Toggle Priority
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sortedTickets.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            itemsPerPage={itemsPerPage}
            totalItems={sortedTickets.length}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        )}
      </div>

      {sortedTickets.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <i className="ri-ticket-line text-6xl text-gray-300 mb-4"></i>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No tickets found</h3>
          <p className="text-gray-600">Try adjusting your search criteria.</p>
        </div>
      )}
    </div>
  );
}
