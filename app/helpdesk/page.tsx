'use client';

import { useState } from 'react';
import StaffHeader from '../components/StaffHeader';
import TicketCard from '../components/TicketCard';
import { useTickets, TicketProvider } from '../contexts/TicketContext';

function HelpdeskContent() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { getAssignedToMeTickets } = useTickets();

  const assignedTickets = getAssignedToMeTickets();

  const filteredTickets = assignedTickets.filter(ticket => {
    if (activeFilter === 'all') return true;
    return ticket.status === activeFilter;
  });

  const getStatusCount = (status: string) => {
    if (status === 'all') return assignedTickets.length;
    return assignedTickets.filter(ticket => ticket.status === status).length;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <StaffHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Assigned to Me</h1>
          <p className="text-gray-600 mt-2">Tickets from other departments that need your attention</p>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-1 mb-6 inline-flex">
          {[
            { key: 'all', label: 'All Tickets', count: getStatusCount('all') },
            { key: 'open', label: 'Open', count: getStatusCount('open') },
            { key: 'in_progress', label: 'In Progress', count: getStatusCount('in_progress') },
            { key: 'resolved', label: 'Resolved', count: getStatusCount('resolved') },
            { key: 'closed', label: 'Closed', count: getStatusCount('closed') }
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeFilter === filter.key
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>

        {/* Tickets Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>

        {filteredTickets.length === 0 && (
          <div className="text-center py-12">
            <i className="ri-ticket-line text-6xl text-gray-300 mb-4"></i>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tickets assigned to you</h3>
            <p className="text-gray-600">
              {activeFilter === 'all' 
                ? 'You have no tickets assigned to you at the moment.' 
                : 'No tickets match the current filter.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function StaffHelpdesk() {
  return (
    <TicketProvider>
      <HelpdeskContent />
    </TicketProvider>
  );
}
