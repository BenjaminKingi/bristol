'use client';

import { useState, useEffect } from 'react';

export default function SuperAdminOverview() {
  const [stats, setStats] = useState({
    totalBranches: 5,
    totalAdmins: 12,
    totalStaff: 45,
    totalTickets: 234,
    openTickets: 67,
    inProgressTickets: 23,
    resolvedTickets: 144,
    criticalTickets: 8
  });

  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: 'ticket_created',
      message: 'New critical ticket created by Dr. Sarah Wilson',
      branch: 'Kitengela',
      time: '2 minutes ago',
      icon: 'ri-alert-line',
      color: 'text-red-600'
    },
    {
      id: 2,
      type: 'admin_added',
      message: 'New admin John Doe added to Fedha branch',
      branch: 'Fedha',
      time: '15 minutes ago',
      icon: 'ri-user-add-line',
      color: 'text-green-600'
    },
    {
      id: 3,
      type: 'ticket_resolved',
      message: 'IT Support ticket resolved by Mike Chen',
      branch: 'Tassia',
      time: '1 hour ago',
      icon: 'ri-check-line',
      color: 'text-blue-600'
    },
    {
      id: 4,
      type: 'staff_registered',
      message: 'New staff member registered at Utawala',
      branch: 'Utawala',
      time: '2 hours ago',
      icon: 'ri-team-line',
      color: 'text-purple-600'
    }
  ]);

  const [branchStats, setBranchStats] = useState([
    { name: 'Kitengela', admins: 3, staff: 12, tickets: 45, openTickets: 12 },
    { name: 'Fedha', admins: 2, staff: 8, tickets: 32, openTickets: 8 },
    { name: 'Tassia', admins: 2, staff: 10, tickets: 38, openTickets: 15 },
    { name: 'Utawala', admins: 3, staff: 9, tickets: 41, openTickets: 18 },
    { name: 'Machakos', admins: 2, staff: 6, tickets: 28, openTickets: 14 }
  ]);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">System Overview</h1>
        <p className="text-gray-600 mt-1">Complete system statistics and activity monitoring</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Branches</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalBranches}</p>
            </div>
            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
              <i className="ri-building-line text-cyan-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Admins</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalAdmins}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="ri-admin-line text-blue-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Staff</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalStaff}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i className="ri-team-line text-green-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Tickets</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalTickets}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i className="ri-ticket-line text-purple-600 text-xl"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ticket Status Overview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{stats.openTickets}</div>
                <div className="text-sm text-red-600">Open</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">{stats.inProgressTickets}</div>
                <div className="text-sm text-yellow-600">In Progress</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{stats.resolvedTickets}</div>
                <div className="text-sm text-green-600">Resolved</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{stats.criticalTickets}</div>
                <div className="text-sm text-orange-600">Critical</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-gray-100`}>
                  <i className={`${activity.icon} ${activity.color} text-sm`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs text-gray-500">{activity.branch}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Branch Statistics</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">Branch</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Admins</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Staff</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Total Tickets</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Open Tickets</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
              </tr>
            </thead>
            <tbody>
              {branchStats.map((branch, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{branch.name}</td>
                  <td className="py-3 px-4 text-gray-700">{branch.admins}</td>
                  <td className="py-3 px-4 text-gray-700">{branch.staff}</td>
                  <td className="py-3 px-4 text-gray-700">{branch.tickets}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      branch.openTickets > 15 ? 'bg-red-100 text-red-800' :
                      branch.openTickets > 10 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {branch.openTickets}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}