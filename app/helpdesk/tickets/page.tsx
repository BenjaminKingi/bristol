
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTickets } from '../../contexts/TicketContext';
import TicketCard from '../../components/TicketCard';
import CreateTicketModal from '../../components/CreateTicketModal';
import StaffHeader from '../../components/StaffHeader';

export default function TicketsPage() {
  const { getMySubmittedTickets } = useTickets();
  const myTickets = getMySubmittedTickets();
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const getTicketsByStatus = (status: string) => {
    if (status === 'all') return myTickets;
    if (status === 'active') {
      return myTickets.filter(ticket => 
        ticket.status === 'open' || ticket.status === 'in_progress' || ticket.status === 'reopened'
      );
    }
    return myTickets.filter(ticket => ticket.status === status);
  };

  const filteredTickets = getTicketsByStatus(activeTab).filter((ticket) => {
    return ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
           ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
           ticket.id.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const getStatusCount = (status: string) => {
    return getTicketsByStatus(status).length;
  };

  const statusTabs = [
    { key: 'all', label: 'All Tickets', icon: 'ri-inbox-line' },
    { key: 'active', label: 'Active', icon: 'ri-time-line' },
    { key: 'open', label: 'Open', icon: 'ri-mail-open-line' },
    { key: 'in_progress', label: 'In Progress', icon: 'ri-loader-4-line' },
    { key: 'resolved', label: 'Resolved', icon: 'ri-checkbox-circle-line' },
    { key: 'closed', label: 'Closed', icon: 'ri-close-circle-line' },
    { key: 'reopened', label: 'Reopened', icon: 'ri-restart-line' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <StaffHeader />
      
      <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Tickets</h1>
              <p className="text-gray-600 mt-2">Tickets you've submitted for assistance from other departments</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-blue-800 transition-all duration-200 flex items-center whitespace-nowrap cursor-pointer"
            >
              <i className="ri-add-line mr-2"></i>
              Create New Ticket
            </button>
          </div>

          {/* Search Bar */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
            <div className="relative">
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                placeholder="Search tickets by title, description, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          {/* Status Tabs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6 overflow-x-auto">
            <div className="flex p-2 gap-2 min-w-max">
              {statusTabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === tab.key
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <i className={`${tab.icon} text-lg`}></i>
                  <span>{tab.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    activeTab === tab.key
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}>
                    {getStatusCount(tab.key)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Tickets Grid */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {filteredTickets.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 p-6">
                {filteredTickets.map((ticket) => (
                  <TicketCard key={ticket.id} ticket={ticket} linkType="submitted" />
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <i className="ri-ticket-line text-6xl text-gray-300 mb-4"></i>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No tickets found</h3>
                <p className="text-gray-600 mb-6">
                  {searchTerm
                    ? 'Try adjusting your search criteria.'
                    : activeTab === 'all'
                    ? 'You haven\'t submitted any tickets yet. Create one when you need assistance.'
                    : `You have no ${activeTab === 'active' ? 'active' : activeTab.replace('_', ' ')} tickets.`}
                </p>
                {!searchTerm && activeTab === 'all' && (
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 cursor-pointer whitespace-nowrap"
                  >
                    Create Your First Ticket
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Create Ticket Modal */}
        {showCreateModal && (
          <CreateTicketModal onClose={() => setShowCreateModal(false)} />
        )}
      </div>
    </div>
  );
}
