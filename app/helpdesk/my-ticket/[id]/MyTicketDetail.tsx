
'use client';

import { useState } from 'react';
import Link from 'next/link';
import StaffHeader from '../../../components/StaffHeader';
import { useTickets } from '../../../contexts/TicketContext';

interface MyTicketDetailProps {
  ticketId: string;
}

interface Comment {
  id: number;
  author: string;
  role: string;
  content: string;
  timestamp: string;
  avatar: string;
}

export default function MyTicketDetail({ ticketId }: MyTicketDetailProps) {
  const { getTicket, updateTicket } = useTickets();
  const ticket = getTicket(ticketId);
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: 'Current User',
      role: 'Submitter',
      content: "I've tried restarting the computer multiple times but it still won't turn on. This is urgent as we need it for patient records.",
      timestamp: '2024-01-15T10:45:00Z',
      avatar: 'CU'
    },
    {
      id: 2,
      author: 'IT Support Team',
      role: 'Assigned Technician',
      content: "I'll come check it out within the next hour. Will bring a replacement power supply just in case.",
      timestamp: '2024-01-15T11:20:00Z',
      avatar: 'IT'
    }
  ]);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  if (!ticket) {
    return (
      <div className="min-h-screen bg-gray-50">
        <StaffHeader />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
            <i className="ri-error-warning-line text-6xl text-gray-400 mb-4"></i>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Ticket Not Found</h2>
            <p className="text-gray-600 mb-6">The ticket you're looking for doesn't exist.</p>
            <Link
              href="/helpdesk/tickets"
              className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 cursor-pointer whitespace-nowrap"
            >
              <i className="ri-arrow-left-line mr-2"></i>
              Back to My Tickets
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
        return 'bg-red-500 text-white';
      case 'high':
        return 'bg-orange-500 text-white';
      case 'medium':
        return 'bg-yellow-500 text-white';
      case 'low':
        return 'bg-green-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handlePostComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: comments.length + 1,
      author: 'Current User',
      role: 'Submitter',
      content: newComment,
      timestamp: new Date().toISOString(),
      avatar: 'CU'
    };

    setComments([...comments, comment]);
    setNewComment('');

    updateTicket(ticket.id, { 
      comments: comments.length + 1,
      updated_at: new Date().toISOString()
    });

    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <StaffHeader />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          href="/helpdesk/tickets"
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6 cursor-pointer whitespace-nowrap"
        >
          <i className="ri-arrow-left-line mr-2"></i>
          Back to My Tickets
        </Link>

        {/* Ticket Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-sm font-medium text-gray-500">{ticket.id}</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(
                    ticket.priority
                  )}`}
                >
                  {ticket.priority.toUpperCase()} PRIORITY
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                    ticket.status
                  )}`}
                >
                  {ticket.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{ticket.title}</h1>
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <i className="ri-building-line mr-2"></i>
                  <span>Assigned to: {ticket.department}</span>
                </div>
                <div className="flex items-center">
                  <i className="ri-time-line mr-2"></i>
                  <span>Created: {formatDate(ticket.created_at)}</span>
                </div>
                <div className="flex items-center">
                  <i className="ri-refresh-line mr-2"></i>
                  <span>Updated: {formatDate(ticket.updated_at)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Description</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{ticket.description}</p>
          </div>

          {/* Ticket Info */}
          <div className="border-t border-gray-200 pt-6 mt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Ticket Information</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Submitted By</p>
                <p className="text-gray-900 font-medium">{ticket.submitter}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Assigned Department</p>
                <p className="text-gray-900 font-medium">{ticket.department}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Assigned To</p>
                <p className="text-gray-900 font-medium">{ticket.assigned_to || 'Unassigned'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Category</p>
                <p className="text-gray-900 font-medium">{ticket.category || 'General'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <i className="ri-message-2-line mr-2 text-blue-600"></i>
            Comments ({comments.length})
          </h2>

          {/* Comments List */}
          <div className="space-y-4 mb-6">
            {comments.map((comment) => (
              <div key={comment.id} className="flex space-x-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-semibold flex-shrink-0">
                  {comment.avatar}
                </div>
                <div className="flex-1">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="font-semibold text-gray-900">{comment.author}</span>
                        <span className="text-sm text-gray-500 ml-2">• {comment.role}</span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {formatDate(comment.timestamp)}
                      </span>
                    </div>
                    <p className="text-gray-700">{comment.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Success Message */}
          {showSuccessMessage && (
            <div className="mb-4 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
              <i className="ri-checkbox-circle-fill text-green-600 text-xl mr-3"></i>
              <span className="text-green-800 font-medium">Comment posted successfully!</span>
            </div>
          )}

          {/* Add Comment */}
          <div className="border-t border-gray-200 pt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Add a comment
            </label>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Type your comment here..."
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <div className="flex items-center justify-between mt-3">
              <span className="text-sm text-gray-500">
                {newComment.length}/500 characters
              </span>
              <button
                onClick={handlePostComment}
                disabled={!newComment.trim()}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
              >
                <i className="ri-send-plane-fill mr-2"></i>
                Post Comment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
