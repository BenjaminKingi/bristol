'use client';

import { useState } from 'react';
import StaffHeader from '../../components/StaffHeader';
import Link from 'next/link';

export default function Notifications() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'ticket_update',
      title: 'Ticket TK-001 has been updated',
      message: 'Your ticket "Computer not starting in Room 205" has been assigned to Michael Chen from IT Support.',
      timestamp: '2024-01-15T14:30:00Z',
      read: false,
      priority: 'medium',
      actionUrl: '/helpdesk/ticket/TK-001'
    },
    {
      id: 2,
      type: 'system_maintenance',
      title: 'Scheduled System Maintenance',
      message: 'The help desk system will be unavailable for maintenance on January 20th from 2:00 AM to 4:00 AM.',
      timestamp: '2024-01-15T10:00:00Z',
      read: false,
      priority: 'high',
      actionUrl: null
    },
    {
      id: 3,
      type: 'ticket_resolved',
      title: 'Ticket TK-003 has been resolved',
      message: 'Your ticket "Air conditioning too cold in Ward 3" has been marked as resolved. The temperature has been adjusted.',
      timestamp: '2024-01-14T16:45:00Z',
      read: true,
      priority: 'low',
      actionUrl: '/helpdesk/ticket/TK-003'
    },
    {
      id: 4,
      type: 'security_alert',
      title: 'New login detected',
      message: 'A new login to your account was detected from Windows Desktop - Chrome at 192.168.1.45.',
      timestamp: '2024-01-14T08:00:00Z',
      read: true,
      priority: 'medium',
      actionUrl: '/helpdesk/profile'
    },
    {
      id: 5,
      type: 'ticket_comment',
      title: 'New comment on TK-002',
      message: 'IT Support has added a comment to your ticket "Printer out of toner in Nursing Station B".',
      timestamp: '2024-01-13T15:20:00Z',
      read: true,
      priority: 'low',
      actionUrl: '/helpdesk/ticket/TK-002'
    },
    {
      id: 6,
      type: 'knowledge_base',
      title: 'New Knowledge Base Article',
      message: 'A new article "Network Connectivity Troubleshooting" has been added to the knowledge base.',
      timestamp: '2024-01-13T12:00:00Z',
      read: true,
      priority: 'low',
      actionUrl: '/helpdesk/knowledge-base'
    },
    {
      id: 7,
      type: 'ticket_created',
      title: 'Ticket TK-004 created successfully',
      message: 'Your ticket "Medical equipment calibration needed" has been created and assigned ticket number TK-004.',
      timestamp: '2024-01-12T08:15:00Z',
      read: true,
      priority: 'medium',
      actionUrl: '/helpdesk/ticket/TK-004'
    }
  ]);

  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    ticketUpdates: true,
    systemAlerts: true,
    securityAlerts: true,
    knowledgeBase: false
  });

  const filteredNotifications = notifications.filter(notification => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'unread') return !notification.read;
    if (activeFilter === 'read') return notification.read;
    return notification.type === activeFilter;
  });

  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'ticket_update': return 'ri-refresh-line';
      case 'ticket_resolved': return 'ri-check-line';
      case 'ticket_comment': return 'ri-chat-3-line';
      case 'ticket_created': return 'ri-add-line';
      case 'system_maintenance': return 'ri-tools-line';
      case 'security_alert': return 'ri-shield-line';
      case 'knowledge_base': return 'ri-book-line';
      default: return 'ri-notification-line';
    }
  };

  const getNotificationColor = (type: string, priority: string) => {
    if (priority === 'high') return 'bg-red-100 text-red-600';
    if (priority === 'medium') return 'bg-blue-100 text-blue-600';
    return 'bg-gray-100 text-gray-600';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const filters = [
    { key: 'all', label: 'All', count: notifications.length },
    { key: 'unread', label: 'Unread', count: unreadCount },
    { key: 'ticket_update', label: 'Ticket Updates', count: notifications.filter(n => n.type === 'ticket_update').length },
    { key: 'system_maintenance', label: 'System', count: notifications.filter(n => n.type === 'system_maintenance').length },
    { key: 'security_alert', label: 'Security', count: notifications.filter(n => n.type === 'security_alert').length }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <StaffHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Link href="/helpdesk" className="text-blue-600 hover:text-blue-800 mr-2 cursor-pointer">
                <i className="ri-arrow-left-line"></i>
              </Link>
              <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
              {unreadCount > 0 && (
                <span className="ml-3 bg-red-500 text-white text-sm px-2 py-1 rounded-full">
                  {unreadCount}
                </span>
              )}
            </div>
            <div className="flex space-x-3">
              <button
                onClick={markAllAsRead}
                className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
              >
                Mark All as Read
              </button>
            </div>
          </div>
          <p className="text-gray-600">Stay updated with your tickets and system alerts</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Filter Tabs */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter Notifications</h3>
              <div className="space-y-2">
                {filters.map((filter) => (
                  <button
                    key={filter.key}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                      activeFilter === filter.key
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{filter.label}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {filter.count}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Notification Settings */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Settings</h3>
              <div className="space-y-3">
                {[
                  { key: 'emailNotifications', label: 'Email Notifications' },
                  { key: 'pushNotifications', label: 'Push Notifications' },
                  { key: 'smsNotifications', label: 'SMS Notifications' },
                  { key: 'ticketUpdates', label: 'Ticket Updates' },
                  { key: 'systemAlerts', label: 'System Alerts' },
                  { key: 'securityAlerts', label: 'Security Alerts' },
                  { key: 'knowledgeBase', label: 'Knowledge Base Updates' }
                ].map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{setting.label}</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings[setting.key as keyof typeof settings]}
                        onChange={(e) => setSettings(prev => ({ ...prev, [setting.key]: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Link href="/helpdesk/profile" className="text-blue-600 hover:text-blue-800 text-sm font-medium cursor-pointer">
                  Advanced Settings <i className="ri-arrow-right-line ml-1"></i>
                </Link>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Notifications List */}
            <div className="space-y-4">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow ${
                    !notification.read ? 'border-l-4 border-l-blue-500' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getNotificationColor(notification.type, notification.priority)}`}>
                        <i className={`${getNotificationIcon(notification.type)} text-lg`}></i>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className={`font-semibold ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                            {notification.title}
                          </h3>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(notification.priority)}`}>
                            {notification.priority}
                          </span>
                        </div>
                        
                        <p className={`text-sm mb-3 ${!notification.read ? 'text-gray-700' : 'text-gray-600'}`}>
                          {notification.message}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">
                            {formatTimestamp(notification.timestamp)}
                          </span>
                          
                          <div className="flex items-center space-x-2">
                            {notification.actionUrl && (
                              <Link
                                href={notification.actionUrl}
                                className="text-blue-600 hover:text-blue-800 text-sm font-medium cursor-pointer"
                              >
                                View Details
                              </Link>
                            )}
                            {!notification.read && (
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="text-gray-500 hover:text-gray-700 text-sm cursor-pointer"
                              >
                                Mark as Read
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="text-gray-400 hover:text-red-500 cursor-pointer"
                      >
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredNotifications.length === 0 && (
              <div className="text-center py-12">
                <i className="ri-notification-off-line text-6xl text-gray-300 mb-4"></i>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications found</h3>
                <p className="text-gray-600">
                  {activeFilter === 'unread' 
                    ? "You're all caught up! No unread notifications."
                    : "No notifications match the current filter."
                  }
                </p>
              </div>
            )}

            {/* Load More */}
            {filteredNotifications.length > 0 && (
              <div className="text-center mt-8">
                <button className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer">
                  Load More Notifications
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}