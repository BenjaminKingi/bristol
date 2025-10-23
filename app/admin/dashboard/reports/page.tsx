
'use client';

import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import Pagination from '../../../components/Pagination';

export default function AdminReports() {
  const [dateRange, setDateRange] = useState('7days');
  const [reportType, setReportType] = useState('overview');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Sample data for charts
  const ticketTrendData = [
    { date: '2024-01-10', created: 12, resolved: 8, pending: 15 },
    { date: '2024-01-11', created: 15, resolved: 12, pending: 18 },
    { date: '2024-01-12', created: 8, resolved: 14, pending: 12 },
    { date: '2024-01-13', created: 18, resolved: 10, pending: 20 },
    { date: '2024-01-14', created: 22, resolved: 16, pending: 26 },
    { date: '2024-01-15', created: 14, resolved: 20, pending: 20 },
    { date: '2024-01-16', created: 16, resolved: 18, pending: 18 }
  ];

  const departmentData = [
    { department: 'IT Support', tickets: 45, resolved: 38, pending: 7 },
    { department: 'Facilities', tickets: 32, resolved: 28, pending: 4 },
    { department: 'Biomedical', tickets: 18, resolved: 15, pending: 3 },
    { department: 'Security', tickets: 12, resolved: 10, pending: 2 },
    { department: 'Housekeeping', tickets: 25, resolved: 22, pending: 3 }
  ];

  const priorityData = [
    { name: 'Low', value: 35, color: '#10B981' },
    { name: 'Medium', value: 45, color: '#F59E0B' },
    { name: 'High', value: 25, color: '#EF4444' },
    { name: 'Urgent', value: 8, color: '#DC2626' }
  ];

  const staffPerformanceData = [
    { id: 'STF-001', name: 'Mike Chen', department: 'IT Support', assigned: 15, resolved: 12, avg_time: '2.3 hours', rating: 4.8 },
    { id: 'STF-002', name: 'Alex Rodriguez', department: 'IT Support', assigned: 8, resolved: 7, avg_time: '3.1 hours', rating: 4.6 },
    { id: 'STF-003', name: 'David Kim', department: 'Facilities', assigned: 12, resolved: 11, avg_time: '1.8 hours', rating: 4.9 },
    { id: 'STF-004', name: 'Dr. Emily Chen', department: 'Biomedical', assigned: 5, resolved: 5, avg_time: '4.2 hours', rating: 4.7 },
    { id: 'STF-005', name: 'James Wilson', department: 'Security', assigned: 3, resolved: 2, avg_time: '2.7 hours', rating: 4.2 },
    { id: 'STF-006', name: 'Maria Santos', department: 'Housekeeping', assigned: 9, resolved: 8, avg_time: '1.5 hours', rating: 4.8 },
    { id: 'STF-007', name: 'John Smith', department: 'IT Support', assigned: 11, resolved: 9, avg_time: '2.9 hours', rating: 4.5 },
    { id: 'STF-008', name: 'Sarah Johnson', department: 'Facilities', assigned: 7, resolved: 6, avg_time: '2.1 hours', rating: 4.6 },
    { id: 'STF-009', name: 'Robert Brown', department: 'Biomedical', assigned: 4, resolved: 4, avg_time: '3.8 hours', rating: 4.4 },
    { id: 'STF-010', name: 'Lisa Davis', department: 'Security', assigned: 6, resolved: 5, avg_time: '2.4 hours', rating: 4.3 },
    { id: 'STF-011', name: 'Michael Wilson', department: 'Housekeeping', assigned: 8, resolved: 7, avg_time: '1.7 hours', rating: 4.7 },
    { id: 'STF-012', name: 'Jennifer Lee', department: 'IT Support', assigned: 13, resolved: 10, avg_time: '3.2 hours', rating: 4.4 }
  ];

  // Pagination for staff performance table
  const totalPages = Math.ceil(staffPerformanceData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStaffData = staffPerformanceData.slice(startIndex, startIndex + itemsPerPage);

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
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-600 mt-1">Comprehensive insights into helpdesk performance</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="1year">Last Year</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
            >
              <option value="overview">Overview</option>
              <option value="department">Department Analysis</option>
              <option value="staff">Staff Performance</option>
              <option value="trends">Trend Analysis</option>
            </select>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Tickets</p>
              <p className="text-2xl font-bold text-gray-900">132</p>
              <p className="text-sm text-green-600">+12% from last week</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="ri-ticket-line text-blue-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Resolved</p>
              <p className="text-2xl font-bold text-gray-900">98</p>
              <p className="text-sm text-green-600">74% resolution rate</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i className="ri-check-line text-green-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Response Time</p>
              <p className="text-2xl font-bold text-gray-900">2.4h</p>
              <p className="text-sm text-red-600">+0.3h from last week</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <i className="ri-time-line text-yellow-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Customer Satisfaction</p>
              <p className="text-2xl font-bold text-gray-900">4.6</p>
              <p className="text-sm text-green-600">+0.2 from last week</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i className="ri-star-line text-purple-600 text-xl"></i>
            </div>
          </div>
            </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Ticket Trends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Ticket Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={ticketTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="created" stackId="1" stroke="#3B82F6" fill="#3B82F6" />
              <Area type="monotone" dataKey="resolved" stackId="1" stroke="#10B981" fill="#10B981" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Priority Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={(entry: any) => `${entry.name} ${(entry.percent * 100).toFixed(0)}%`}
              >
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Department Performance */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={departmentData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="department" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="resolved" fill="#10B981" name="Resolved" />
            <Bar dataKey="pending" fill="#F59E0B" name="Pending" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Staff Performance Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Staff Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Staff Member
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Resolved
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Success Rate
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedStaffData.map((staff) => (
                <tr key={staff.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-medium text-xs">
                          {staff.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{staff.name}</div>
                        <div className="text-sm text-gray-500">{staff.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{staff.department}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{staff.assigned}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{staff.resolved}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{staff.avg_time}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="text-sm text-gray-900 mr-1">{staff.rating}</span>
                      <i className="ri-star-fill text-yellow-400 text-sm"></i>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${(staff.resolved / staff.assigned) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-900">
                        {Math.round((staff.resolved / staff.assigned) * 100)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={staffPerformanceData.length}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
        />
      </div>
    </div>
  );
}
