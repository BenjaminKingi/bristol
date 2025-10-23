'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import StaffHeader from '../../../components/StaffHeader';
import { useTickets } from '../../../contexts/TicketContext';

interface Comment {
  id: string | number;
  author: string;
  role: string;
  content: string;
  timestamp: string;
  avatar?: string;
}

interface TicketDetailProps {
  ticketId: string;
}

export default function TicketDetail({ ticketId }: TicketDetailProps) {
  const [newComment, setNewComment] = useState('');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showPriorityModal, setShowPriorityModal] = useState(false);
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [showCloseModal, setShowCloseModal] = useState(false);
  const [closeComment, setCloseComment] = useState('');

  const { getTicket, updateTicket } = useTickets();
  const ticket = getTicket(ticketId);

  // Redirect if ticket not found
  useEffect(() => {
    if (!ticket) {
      window.location.href = '/helpdesk';
    }
  }, [ticket]);

  if (!ticket) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <i className="ri-error-warning-line text-6xl text-gray-300 mb-4"></i>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Ticket not found</h3>
          <p className="text-gray-600">The requested ticket could not be found.</p>
        </div>
      </div>
    );
  }

  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: 'Dr. Wanjiku Kamau',
      role: 'Submitter',
      content:
        "I've tried restarting the computer multiple times but it still won't turn on. This is urgent as we need it for patient records.",
      timestamp: '2024-01-15T10:45:00Z',
      avatar: 'WK'
    },
    {
      id: 2,
      author: 'Current User',
      role: 'IT Support',
      content:
        "I'll come check it out within the next hour. Will bring a replacement power supply just in case.",
      timestamp: '2024-01-15T11:20:00Z',
      avatar: 'CU'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'open':
        return 'bg-red-100 text-red-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'closed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'urgent':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColorOriginal = (status: string) => {
    const colors = {
      open: 'bg-red-100 text-red-800',
      in_progress: 'bg-yellow-100 text-yellow-800',
      resolved: 'bg-green-100 text-green-800',
      closed: 'bg-gray-100 text-gray-800',
      urgent: 'bg-orange-100 text-orange-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColorOriginal = (priority: string) => {
    const colors = {
      low: 'text-green-600',
      medium: 'text-yellow-600',
      high: 'text-orange-600',
      urgent: 'text-red-600'
    };
    return colors[priority as keyof typeof colors] || 'text-gray-600';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handlePostComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: comments.length + 1,
      author: 'Current User',
      role: 'IT Support',
      content: newComment,
      timestamp: new Date().toISOString(),
      avatar: 'CU'
    };

    setComments([...comments, comment]);
    setNewComment('');

    if (ticket) {
      updateTicket(ticket.id, { 
        comments: comments.length + 1,
        updated_at: new Date().toISOString()
      });
    }

    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const handleStatusUpdate = (newStatus: string) => {
    updateTicket(ticketId, { 
      status: newStatus.toLowerCase(),
      updated_at: new Date().toISOString()
    });
    setShowStatusModal(false);
    console.log('Status updated:', newStatus);
  };

  const handlePriorityUpdate = (newPriority: string) => {
    updateTicket(ticketId, { 
      priority: newPriority.toLowerCase(),
      updated_at: new Date().toISOString()
    });
    setShowPriorityModal(false);
    console.log('Priority updated:', newPriority);
  };

  const handleReassign = (newAssignee: string) => {
    updateTicket(ticketId, { 
      assigned_to: newAssignee,
      updated_at: new Date().toISOString()
    });
    setShowReassignModal(false);
    console.log('Ticket reassigned:', newAssignee);
  };

  const handleCloseTicket = () => {
    updateTicket(ticketId, { 
      status: 'closed',
      updated_at: new Date().toISOString()
    });
    setShowCloseModal(false);
    setCloseComment('');
    console.log('Ticket closed');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <StaffHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href="/helpdesk" className="hover:text-blue-600 cursor-pointer">
            Helpdesk
          </Link>
          <i className="ri-arrow-right-s-line"></i>
          <Link href="/helpdesk/tickets" className="hover:text-blue-600 cursor-pointer">
            Tickets
          </Link>
          <i className="ri-arrow-right-s-line"></i>
          <span className="text-gray-900">{ticket.id}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Ticket Header */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h1 className="text-2xl font-bold text-gray-900">{ticket.title}</h1>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColorOriginal(ticket.status)}`}>
                      {ticket.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>#{ticket.id}</span>
                    <span>•</span>
                    <span>Created {formatDate(ticket.created_at)}</span>
                    <span>•</span>
                    <span>Updated {formatDate(ticket.updated_at)}</span>
                  </div>
                </div>
              </div>

              {/* Ticket Description */}
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed">{ticket.description}</p>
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

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Ticket Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Ticket Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Status</label>
                  <div className="mt-1">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColorOriginal(
                        ticket.status
                      )}`}
                    >
                      {ticket.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Priority</label>
                  <div className="mt-1">
                    <span
                      className={`text-sm font-medium ${getPriorityColorOriginal(
                        ticket.priority
                      )}`}
                    >
                      {ticket.priority.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Department</label>
                  <p className="text-sm text-gray-900 mt-1">{ticket.department}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Submitted by</label>
                  <p className="text-sm text-gray-900 mt-1">{ticket.submitter}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Assigned to</label>
                  <p className="text-sm text-gray-900 mt-1">{ticket.assigned_to}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Location</label>
                  <p className="text-sm text-gray-900 mt-1">{ticket.location}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Branch</label>
                  <p className="text-sm text-gray-900 mt-1">{ticket.branch}</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setShowStatusModal(true)}
                  className="w-full px-4 py-2 text-left border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium mr-3 ${getStatusColor(
                      ticket.status
                    )}`}
                  >
                    {ticket.status.replace('_', ' ').toUpperCase()}
                  </span>
                  Update Status
                </button>
                <button
                  onClick={() => setShowPriorityModal(true)}
                  className="w-full px-4 py-2 text-left border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium mr-3 ${getPriorityColor(
                      ticket.priority
                    )}`}
                  >
                    {ticket.priority.toUpperCase()}
                  </span>
                  Change Priority
                </button>
                <button
                  onClick={() => setShowReassignModal(true)}
                  className="w-full px-4 py-2 text-left border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <i className="ri-user-line mr-3 text-gray-400"></i>
                  Reassign Ticket
                </button>
                <button
                  onClick={() => setShowCloseModal(true)}
                  className="w-full px-4 py-2 text-left border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <i className="ri-close-circle-line mr-3 text-gray-400"></i>
                  Close Ticket
                </button>
              </div>
            </div>

            {/* Related Tickets */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Tickets</h3>
              <div className="space-y-3">
                <div className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">TK-002</span>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                      In Progress
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Printer out of toner in Nursing Station B
                  </p>
                </div>
                <div className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">TK-003</span>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      Resolved
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Air conditioning too cold in Ward 3
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Update Modal */}
        {showStatusModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Update Ticket Status</h3>
              <div className="space-y-3 mb-6">
                {['Open', 'In Progress', 'Resolved', 'Closed'].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusUpdate(status)}
                    className={`w-full px-4 py-3 text-left border rounded-lg hover:bg-gray-50 cursor-pointer ${
                      ticket.status === status.toLowerCase().replace(' ', '_')
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200'
                    }`}
                  >
                    <span className={`px-2 py-1 rounded-full text-xs font-medium mr-3 ${getStatusColor(status)}`}>
                      {status.toUpperCase()}
                    </span>
                    {status}
                  </button>
                ))}
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowStatusModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Priority Update Modal */}
        {showPriorityModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Change Priority Level</h3>
              <div className="space-y-3 mb-6">
                {['Low', 'Medium', 'High', 'Urgent'].map((priority) => (
                  <button
                    key={priority}
                    onClick={() => handlePriorityUpdate(priority)}
                    className={`w-full px-4 py-3 text-left border rounded-lg hover:bg-gray-50 cursor-pointer ${
                      ticket.priority === priority.toLowerCase()
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200'
                    }`}
                  >
                    <span className={`px-2 py-1 rounded-full text-xs font-medium mr-3 ${getPriorityColor(priority)}`}>
                      {priority.toUpperCase()}
                    </span>
                    {priority}
                  </button>
                ))}
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowPriorityModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Reassign Modal */}
        {showReassignModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Reassign Ticket</h3>
              <div className="space-y-3 mb-6">
                {[
                  { name: 'Kariuki Ndungu', role: 'Senior IT Technician', initials: 'KN' },
                  { name: 'Wanjiku Kamau', role: 'IT Support Specialist', initials: 'WK' },
                  { name: 'Otieno Mboya', role: 'Network Administrator', initials: 'OM' },
                  { name: 'Akinyi Odhiambo', role: 'IT Manager', initials: 'AO' }
                ].map((staff) => (
                  <button
                    key={staff.name}
                    onClick={() => handleReassign(staff.name)}
                    className={`w-full px-4 py-3 text-left border rounded-lg hover:bg-gray-50 cursor-pointer ${
                      ticket.assigned_to === staff.name ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium mr-3">
                        {staff.initials}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{staff.name}</div>
                        <div className="text-sm text-gray-500">{staff.role}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowReassignModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Close Ticket Modal */}
        {showCloseModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Close Ticket</h3>
              <p className="text-gray-600 mb-4">
                Are you sure you want to close this ticket? This action will mark the issue as resolved.
              </p>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Closing Comment (Optional)
                </label>
                <textarea
                  value={closeComment}
                  onChange={(e) => setCloseComment(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Add any final notes about the resolution..."
                  maxLength={500}
                />
                <div className="text-xs text-gray-500 mt-1">{closeComment.length}/500 characters</div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowCloseModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCloseTicket}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 cursor-pointer whitespace-nowrap"
                >
                  Close Ticket
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
