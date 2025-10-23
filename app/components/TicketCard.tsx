
'use client';

import Link from 'next/link';
import { useMemo } from 'react';

interface Ticket {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  department: string;
  created_at: string;
  updated_at: string;
  comments: number;
}

interface TicketCardProps {
  ticket: Ticket;
  linkType?: 'assigned' | 'submitted';
}

/**
 * A presentational component that renders a ticket summary.
 * The component validates required fields and provides sensible fall‑backs
 * to avoid runtime crashes when data is incomplete.
 */
export default function TicketCard({
  ticket,
  linkType = 'assigned',
}: TicketCardProps) {
  // Defensive defaults – ensures the component never throws because of
  // undefined/null values coming from an API.
  const safeTicket = useMemo(() => ({
    id: ticket.id ?? '---',
    title: ticket.title ?? '',
    description: ticket.description ?? '',
    status: ticket.status ?? 'unknown',
    priority: ticket.priority ?? 'low',
    department: ticket.department ?? '',
    created_at: ticket.created_at ?? new Date().toISOString(),
    comments: typeof ticket.comments === 'number' ? ticket.comments : 0,
  }), [ticket]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-red-100 text-red-800';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'closed':
        return 'bg-gray-100 text-gray-800';
      case 'reopened':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-500';
      case 'high':
        return 'bg-orange-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return 'Invalid date';
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open':
        return 'ri-error-warning-line';
      case 'in_progress':
        return 'ri-time-line';
      case 'resolved':
        return 'ri-check-line';
      case 'closed':
        return 'ri-lock-line';
      case 'reopened':
        return 'ri-restart-line';
      default:
        return 'ri-question-line';
    }
  };

  const ticketLink =
    linkType === 'submitted'
      ? `/helpdesk/my-ticket/${safeTicket.id}`
      : `/helpdesk/ticket/${safeTicket.id}`;

  return (
    <Link href={ticketLink} className="cursor-pointer">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-500">{safeTicket.id}</span>
            <div className={`w-2 h-2 rounded-full ${getPriorityColor(safeTicket.priority)}`}></div>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(safeTicket.status)}`}>
            <i className={`${getStatusIcon(safeTicket.status)} mr-1`}></i>
            {safeTicket.status.replace('_', ' ').toUpperCase()}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {safeTicket.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {safeTicket.description}
        </p>

        {/* Department */}
        <div className="flex items-center mb-4">
          <i className="ri-building-line text-gray-400 mr-2"></i>
          <span className="text-sm text-gray-600">{safeTicket.department}</span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-4">
            <span>
              <i className="ri-time-line mr-1"></i>
              {formatDate(safeTicket.created_at)}
            </span>
            <span>
              <i className="ri-message-2-line mr-1"></i>
              {safeTicket.comments} comments
            </span>
          </div>
          <i className="ri-arrow-right-line text-blue-500"></i>
        </div>
      </div>
    </Link>
  );
}
