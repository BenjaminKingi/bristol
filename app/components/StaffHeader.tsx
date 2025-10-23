
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function StaffHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const notifications = [
    {
      id: 1,
      title: 'System Maintenance',
      message: 'Scheduled maintenance tonight 11 PM - 2 AM',
      time: '2 hours ago',
      type: 'warning',
      unread: true
    },
    {
      id: 2,
      title: 'New Knowledge Base Article',
      message: 'WiFi troubleshooting guide has been updated',
      time: '1 day ago',
      type: 'info',
      unread: true
    },
    {
      id: 3,
      title: 'Ticket Update',
      message: 'Your printer issue ticket has been resolved',
      time: '2 days ago',
      type: 'success',
      unread: false
    }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  const isActivePage = (path: string) => {
    return pathname === path;
  };

  const handleSignOut = () => {
    // Clear any stored user data
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
      localStorage.removeItem('authToken');
      sessionStorage.clear();
    }
    
    // Close the menu
    setIsMenuOpen(false);
    
    // Redirect to login page
    router.push('/');
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - aligned with page content */}
          <div className="flex items-center">
            <div className="w-64">
              <Link href="/" className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <i className="ri-hospital-line text-white text-lg"></i>
                </div>
                <span className="text-xl font-bold text-gray-900">Bristol HelpDesk</span>
              </Link>
            </div>
          </div>

          {/* Centered Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/helpdesk" className={`px-3 py-2 text-sm font-medium cursor-pointer ${
              isActivePage('/helpdesk') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
            }`}>
              Home
            </Link>
            <Link href="/helpdesk/tickets" className={`px-3 py-2 text-sm font-medium cursor-pointer ${
              isActivePage('/helpdesk/tickets') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
            }`}>
              My Tickets
            </Link>
            <Link href="/helpdesk/knowledge-base" className={`px-3 py-2 text-sm font-medium cursor-pointer ${
              isActivePage('/helpdesk/knowledge-base') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
            }`}>
              Knowledge Base
            </Link>
            <Link href="/helpdesk/contact" className={`px-3 py-2 text-sm font-medium cursor-pointer ${
              isActivePage('/helpdesk/contact') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
            }`}>
              Contact
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                className="p-2 text-gray-400 hover:text-gray-600 relative cursor-pointer"
              >
                <i className="ri-notification-line w-6 h-6"></i>
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {isNotificationOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
                      <Link href="/helpdesk/notifications" className="text-blue-600 hover:text-blue-800 text-sm cursor-pointer">
                        View all
                      </Link>
                    </div>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.slice(0, 3).map((notification) => (
                      <div key={notification.id} className={`p-4 border-b border-gray-100 hover:bg-gray-50 ${notification.unread ? 'bg-blue-50' : ''}`}>
                        <div className="flex items-start">
                          <div className={`w-2 h-2 rounded-full mt-2 mr-3 ${notification.unread ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                          <div className="flex-1">
                            <h4 className="text-sm font-medium text-gray-900">{notification.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
              >
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-medium text-sm">JS</span>
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-gray-900">John Smith</p>
                  <p className="text-xs text-gray-500">Nurse - ICU</p>
                </div>
                <i className="ri-arrow-down-s-line text-gray-400"></i>
              </button>

              {isMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="py-1">
                    <Link href="/helpdesk/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">
                      <i className="ri-user-line mr-2"></i>
                      Profile
                    </Link>
                    <Link href="/helpdesk/tickets" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">
                      <i className="ri-ticket-line mr-2"></i>
                      My Tickets
                    </Link>
                    <div className="border-t border-gray-100"></div>
                    <button 
                      onClick={handleSignOut}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      <i className="ri-logout-line mr-2"></i>
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <i className="ri-menu-line w-6 h-6"></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="space-y-2">
              <Link href="/helpdesk" className={`block px-3 py-2 cursor-pointer ${
                isActivePage('/helpdesk') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}>
                Home
              </Link>
              <Link href="/helpdesk/tickets" className={`block px-3 py-2 cursor-pointer ${
                isActivePage('/helpdesk/tickets') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}>
                My Tickets
              </Link>
              <Link href="/helpdesk/knowledge-base" className={`block px-3 py-2 cursor-pointer ${
                isActivePage('/helpdesk/knowledge-base') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}>
                Knowledge Base
              </Link>
              <Link href="/helpdesk/contact" className={`block px-3 py-2 cursor-pointer ${
                isActivePage('/helpdesk/contact') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}>
                Contact
              </Link>
            </nav>
          </div>
        )}
      </div>
      {/* Copyright Notice */}
      <div className="fixed bottom-2 right-2 text-[9px] text-gray-400 opacity-50 pointer-events-none">
        © Benjamin K. Onchaga
      </div>
    </header>
  );
}
