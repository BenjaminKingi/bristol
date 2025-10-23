
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTickets } from '../../../../contexts/TicketContext';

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
  category: string;
  attachments?: string[];
}

interface Comment {
  id: string;
  author: string;
  role: string;
  content: string;
  timestamp: string;
  isInternal?: boolean;
}

interface SuperAdminTicketDetailProps {
  ticketId: string;
}

export default function SuperAdminTicketDetail({ ticketId }: SuperAdminTicketDetailProps) {
  const { updateTicket } = useTickets();

  const [ticket, setTicket] = useState<Ticket>({
    id: ticketId,
    title: 'Network connectivity issues in ICU',
    description: 'Intermittent network drops affecting patient monitoring systems. The issue started this morning around 8:30 AM and has been affecting multiple workstations in the ICU. Staff are unable to access patient records consistently, which is impacting patient care. The network seems to drop every 15-20 minutes and takes about 2-3 minutes to reconnect.',
    priority: 'CRITICAL',
    status: 'OPEN',
    branch: 'Kitengela',
    createdBy: 'Dr. Sarah Wilson',
    assignedTo: 'Mike Chen',
    createdAt: '2024-01-20T08:30:00Z',
    updatedAt: '2024-01-20T09:15:00Z',
    department: 'IT Support',
    category: 'Network Issues',
    attachments: ['network_log.txt', 'error_screenshot.png']
  });

  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'Dr. Sarah Wilson',
      role: 'Doctor',
      content: 'This is affecting patient care. We need this resolved urgently.',
      timestamp: '2024-01-20T08:35:00Z',
      isInternal: false
    },
    {
      id: '2',
      author: 'Mike Chen',
      role: 'IT Support',
      content: 'I\'ve identified the issue with the network switch. Working on a replacement now.',
      timestamp: '2024-01-20T09:15:00Z',
      isInternal: true
    },
    {
      id: '3',
      author: 'Admin User',
      role: 'Admin',
      content: 'Please provide an ETA for resolution.',
      timestamp: '2024-01-20T09:30:00Z',
      isInternal: true
    }
  ]);

  const [newComment, setNewComment] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showPriorityModal, setShowPriorityModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [showCloseModal, setShowCloseModal] = useState(false);
  const [closeComment, setCloseComment] = useState('');

  const statuses = ['OPEN', 'IN_PROGRESS', 'CLOSED', 'REOPENED'];
  const priorities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  const staffMembers = [
    { name: 'Kariuki Ndungu', role: 'Senior IT Technician', initials: 'KN' },
    { name: 'Wanjiku Kamau', role: 'IT Support Specialist', initials: 'WK' },
    { name: 'Kipchoge Mutai', role: 'Network Administrator', initials: 'KM' },
    { name: 'Akinyi Odhiambo', role: 'IT Manager', initials: 'AO' },
    { name: 'Otieno Mboya', role: 'IT Support', initials: 'OM' },
    { name: 'Dr. Njeri Mwangi', role: 'Biomedical Engineer', initials: 'NM' }
  ];

  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    setIsSubmitting(true);

    const newCommentObj: Comment = {
      id: (comments.length + 1).toString(),
      author: 'Super Admin',
      role: 'Super Administrator',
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
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
          <Link href="/super-admin/dashboard/manage-tickets" className="hover:text-cyan-600 cursor-pointer">
            Manage Tickets
          </Link>
          <i className="ri-arrow-right-s-line"></i>
          <span>{ticket.id}</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">{ticket.title}</h1>
        <p className="text-gray-600 mt-1">Ticket Details and Management</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Description</h2>
            <p className="text-gray-700 leading-relaxed">{ticket.description}</p>
            
            {ticket.attachments && ticket.attachments.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-900 mb-2">Attachments</h3>
                <div className="space-y-2">
                  {ticket.attachments.map((attachment, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm text-cyan-600">
                      <i className="ri-attachment-line w-4 h-4 flex items-center justify-center"></i>
                      <span className="hover:underline cursor-pointer">{attachment}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Comments & Updates</h2>
            
            <div className="space-y-4 mb-6">
              {comments.map((comment) => (
                <div key={comment.id} className="border-l-4 border-cyan-200 pl-4 py-2">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-900">{comment.author}</span>
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                        {comment.role}
                      </span>
                      {comment.isInternal && (
                        <span className="text-xs px-2 py-1 bg-red-100 text-red-600 rounded-full">
                          Internal
                        </span>
                      )}
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(comment.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-gray-700">{comment.content}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-center space-x-2 mb-3">
                <input
                  type="checkbox"
                  id="internal"
                  checked={isInternal}
                  onChange={(e) => setIsInternal(e.target.checked)}
                  className="rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
                />
                <label htmlFor="internal" className="text-sm text-gray-700">
                  Internal comment (not visible to ticket creator)
                </label>
              </div>
              <div className="flex space-x-3">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm resize-none"
                  rows={3}
                />
                <button
                  onClick={handleAddComment}
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 cursor-pointer whitespace-nowrap"
                >
                  Add Comment
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Ticket Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Status</label>
                <div className="mt-1 flex items-center justify-between">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(ticket.status)}`}>
                    {ticket.status.replace('_', ' ')}
                  </span>
                  <button
                    onClick={() => setShowStatusModal(true)}
                    className="text-cyan-600 hover:text-cyan-800 text-sm cursor-pointer"
                  >
                    Change
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Priority</label>
                <div className="mt-1 flex items-center justify-between">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(ticket.priority)}`}>
                    {ticket.priority}
                  </span>
                  <button
                    onClick={() => setShowPriorityModal(true)}
                    className="text-cyan-600 hover:text-cyan-800 text-sm cursor-pointer"
                  >
                    Change
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Assigned To</label>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-sm text-gray-900">{ticket.assignedTo || 'Unassigned'}</span>
                  <button
                    onClick={() => setShowAssignModal(true)}
                    className="text-cyan-600 hover:text-cyan-800 text-sm cursor-pointer"
                  >
                    Change
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Branch</label>
                <p className="text-sm text-gray-900 mt-1">{ticket.branch}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Department</label>
                <p className="text-sm text-gray-900 mt-1">{ticket.department}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Category</label>
                <p className="text-sm text-gray-900 mt-1">{ticket.category}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Created By</label>
                <p className="text-sm text-gray-900 mt-1">{ticket.createdBy}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Created</label>
                <p className="text-sm text-gray-900 mt-1">
                  {new Date(ticket.createdAt).toLocaleString()}
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Last Updated</label>
                <p className="text-sm text-gray-900 mt-1">
                  {new Date(ticket.updatedAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              {ticket.status === 'CLOSED' ? (
                <button
                  onClick={() => handleStatusUpdate('REOPENED')}
                  className="w-full px-4 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-restart-line mr-2"></i>Reopen Ticket
                </button>
              ) : (
                <button
                  onClick={() => handleStatusUpdate('CLOSED')}
                  className="w-full px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-close-line mr-2"></i>Close Ticket
                </button>
              )}
              
              <button
                onClick={() => handleStatusUpdate('IN_PROGRESS')}
                className="w-full px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 cursor-pointer whitespace-nowrap"
              >
                <i className="ri-play-line mr-2"></i>Mark In Progress
              </button>
            </div>
          </div>
        </div>
      </div>

      {showStatusModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Change Status</h3>
                <button
                  onClick={() => setShowStatusModal(false)}
                  className="text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
              <div className="space-y-2">
                {statuses.map((status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusUpdate(status)}
                    className={`w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 cursor-pointer ${
                      ticket.status === status ? 'bg-cyan-100 text-cyan-700' : 'text-gray-700'
                    }`}
                  >
                    {status.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {showPriorityModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Change Priority</h3>
                <button
                  onClick={() => setShowPriorityModal(false)}
                  className="text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
              <div className="space-y-2">
                {priorities.map((priority) => (
                  <button
                    key={priority}
                    onClick={() => handlePriorityUpdate(priority)}
                    className={`w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 cursor-pointer ${
                      ticket.priority === priority ? 'bg-cyan-100 text-cyan-700' : 'text-gray-700'
                    }`}
                  >
                    {priority}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {showAssignModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Assign Ticket</h3>
                <button
                  onClick={() => setShowAssignModal(false)}
                  className="text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
              <div className="space-y-2">
                <button
                  onClick={() => handleReassign('')}
                  className={`w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 cursor-pointer ${
                    !ticket.assignedTo ? 'bg-cyan-100 text-cyan-700' : 'text-gray-700'
                  }`}
                >
                  Unassigned
                </button>
                {staffMembers.map((staff) => (
                  <button
                    key={staff.name}
                    onClick={() => handleReassign(staff.name)}
                    className={`w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 cursor-pointer ${
                      ticket.assignedTo === staff.name ? 'bg-cyan-100 text-cyan-700' : 'text-gray-700'
                    }`}
                  >
                    {staff.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
