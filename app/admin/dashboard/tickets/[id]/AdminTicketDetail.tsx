
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTickets } from '../../../../contexts/TicketContext';

interface Comment {
  id: string;
  author: string;
  role: string;
  content: string;
  timestamp: string;
  avatar?: string;
}

interface AdminTicketDetailProps {
  ticketId: string;
}

export default function AdminTicketDetail({ ticketId }: AdminTicketDetailProps) {
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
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
      window.location.href = '/admin/dashboard/tickets';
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
      id: '1',
      author: 'Kipchoge Mutai',
      role: 'Network Administrator',
      content: 'I\'ve received your ticket regarding the computer issue. I\'ll investigate the hardware and check for any power supply failures.',
      timestamp: '2024-01-15T12:00:00Z'
    },
    {
      id: '2',
      author: 'Dr. Wanjiku Kamau',
      role: 'Emergency Physician',
      content: 'Thank you Kipchoge. The issue is affecting our ability to access patient records in this room.',
      timestamp: '2024-01-15T12:15:00Z'
    },
    {
      id: '3',
      author: 'Kipchoge Mutai',
      role: 'Network Administrator',
      content: 'I\'ve identified that the power supply unit needs replacement. I\'m ordering a new one and will install it once it arrives.',
      timestamp: '2024-01-15T13:30:00Z'
    },
    {
      id: '4',
      author: 'Kariuki Ndungu',
      role: 'IT Manager',
      content: 'Kipchoge, please also run a full diagnostic on the system once the PSU is replaced to ensure everything is working properly.',
      timestamp: '2024-01-15T14:00:00Z'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'open': return 'bg-red-100 text-red-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      case 'reopened': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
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

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setIsSubmitting(true);
    
    const newCommentObj: Comment = {
      id: (comments.length + 1).toString(),
      author: 'Admin User',
      role: 'Administrator',
      content: newComment.trim(),
      timestamp: new Date().toISOString()
    };

    setComments(prevComments => [...prevComments, newCommentObj]);
    
    if (ticket) {
      updateTicket(ticket.id, { 
        comments: comments.length + 1,
        updated_at: new Date().toISOString()
      });
    }
    
    setNewComment('');
    setIsSubmitting(false);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const handleStatusUpdate = (newStatus: string) => {
    updateTicket(ticketId, { 
      status: newStatus.toLowerCase().replace(' ', '_'),
      updated_at: new Date().toISOString()
    });
    setShowStatusModal(false);
  };

  const handlePriorityUpdate = (newPriority: string) => {
    updateTicket(ticketId, { 
      priority: newPriority.toLowerCase(),
      updated_at: new Date().toISOString()
    });
    setShowPriorityModal(false);
  };

  const handleReassign = (newAssignee: string) => {
    updateTicket(ticketId, { 
      assigned_to: newAssignee,
      updated_at: new Date().toISOString()
    });
    setShowReassignModal(false);
  };

  const handleCloseTicket = () => {
    updateTicket(ticketId, { 
      status: 'closed',
      updated_at: new Date().toISOString()
    });
    setShowCloseModal(false);
    setCloseComment('');
  };

  const staffMembers = [
    { name: 'Kariuki Ndungu', role: 'Senior IT Technician', initials: 'KN' },
    { name: 'Wanjiku Kamau', role: 'IT Support Specialist', initials: 'WK' },
    { name: 'Kipchoge Mutai', role: 'Network Administrator', initials: 'KM' },
    { name: 'Akinyi Odhiambo', role: 'IT Manager', initials: 'AO' },
    { name: 'Otieno Mboya', role: 'IT Support', initials: 'OM' },
    { name: 'Dr. Njeri Mwangi', role: 'Biomedical Engineer', initials: 'NM' }
  ];

  return (
    <div className="p-6">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
        <Link href="/admin/dashboard" className="hover:text-blue-600 cursor-pointer">
          Dashboard
        </Link>
        <i className="ri-arrow-right-s-line"></i>
        <Link href="/admin/dashboard/tickets" className="hover:text-blue-600 cursor-pointer">
          Tickets
        </Link>
        <i className="ri-arrow-right-s-line"></i>
        <span className="text-gray-900">{ticket.id}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Ticket Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h1 className="text-2xl font-bold text-gray-900">{ticket.title}</h1>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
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
              <div className="flex space-x-2">
                <button
                  onClick={() => setShowStatusModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium cursor-pointer whitespace-nowrap"
                >
                  Update Status
                </button>
                <button
                  onClick={() => setShowCloseModal(true)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium cursor-pointer whitespace-nowrap"
                >
                  Close Ticket
                </button>
              </div>
            </div>

            {/* Ticket Description */}
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed">{ticket.description}</p>
            </div>
          </div>

          {/* Comments Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Activity & Comments</h2>
              <p className="text-sm text-gray-600 mt-1">{comments.length} comments</p>
            </div>

            <div className="p-6 space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="flex space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-blue-600">
                      {getInitials(comment.author)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="text-sm font-medium text-gray-900">{comment.author}</h4>
                      <span className="text-xs text-gray-500">{comment.role}</span>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-500">{formatDate(comment.timestamp)}</span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Comment Form */}
            <div className="p-6 border-t border-gray-200">
              <form onSubmit={handleSubmitComment}>
                <div className="flex space-x-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-gray-600">AD</span>
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add an admin comment..."
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                      maxLength={500}
                    />
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-gray-500">
                        {newComment.length}/500 characters
                      </span>
                      <button
                        type="submit"
                        disabled={!newComment.trim() || isSubmitting}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium whitespace-nowrap cursor-pointer"
                      >
                        {isSubmitting ? 'Posting...' : 'Post Comment'}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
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
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                    {ticket.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">Priority</label>
                <div className="mt-1">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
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
                <p className="text-sm text-gray-900 mt-1">{ticket.assigned_to || 'Unassigned'}</p>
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

          {/* Admin Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Admin Actions</h3>
            <div className="space-y-3">
              <button 
                onClick={() => setShowStatusModal(true)}
                className="w-full px-4 py-2 text-left border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <i className="ri-refresh-line mr-3 text-gray-400"></i>
                Update Status
              </button>
              <button 
                onClick={() => setShowPriorityModal(true)}
                className="w-full px-4 py-2 text-left border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <i className="ri-flag-line mr-3 text-gray-400"></i>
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
                className="w-full px-4 py-2 text-left border border-red-200 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
              >
                <i className="ri-close-circle-line mr-3"></i>
                Close Ticket
              </button>
            </div>
          </div>

          {/* Ticket Statistics */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ticket Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Response Time</span>
                <span className="text-sm font-medium text-gray-900">2.5 hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Resolution Time</span>
                <span className="text-sm font-medium text-gray-900">Pending</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Comments</span>
                <span className="text-sm font-medium text-gray-900">{comments.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Last Activity</span>
                <span className="text-sm font-medium text-gray-900">{formatDate(ticket.updated_at)}</span>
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
              {['Open', 'In Progress', 'Resolved', 'Closed', 'Reopened'].map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusUpdate(status)}
                  className={`w-full px-4 py-3 text-left border rounded-lg hover:bg-gray-50 cursor-pointer ${
                    ticket.status === status.toLowerCase().replace(' ', '_') ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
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
                    ticket.priority === priority.toLowerCase() ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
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
              {staffMembers.map((staff) => (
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
  );
}
