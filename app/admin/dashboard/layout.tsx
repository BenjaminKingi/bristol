
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const sidebarItems = [
    { 
      href: '/admin/dashboard/overview', 
      icon: 'ri-dashboard-line', 
      label: 'Dashboard Overview' 
    },
    { 
      href: '/admin/dashboard/tickets', 
      icon: 'ri-ticket-line', 
      label: 'Tickets' 
    },
    { 
      href: '/admin/dashboard/departments', 
      icon: 'ri-building-line', 
      label: 'Departments' 
    },
    { 
      href: '/admin/dashboard/staff', 
      icon: 'ri-team-line', 
      label: 'Staff' 
    },
    { 
      href: '/admin/dashboard/reports', 
      icon: 'ri-bar-chart-line', 
      label: 'Reports' 
    },
    { 
      href: '/admin/dashboard/settings', 
      icon: 'ri-settings-line', 
      label: 'Settings' 
    }
  ];

  const isActivePage = (path: string) => {
    return pathname === path;
  };

  const handleSignOut = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
      localStorage.removeItem('authToken');
      sessionStorage.clear();
    }
    setIsProfileMenuOpen(false);
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'w-64' : 'w-16'} bg-white shadow-lg border-r border-gray-200 transition-all duration-300 flex flex-col`}>
        {/* Logo */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
              <i className="ri-hospital-line text-white text-lg"></i>
            </div>
            {isSidebarOpen && (
              <div className="ml-3">
                <h1 className="text-lg font-bold text-gray-900">Bristol Admin</h1>
                <p className="text-xs text-gray-500">Kitengela Branch</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {sidebarItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActivePage(item.href)
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <i className={`${item.icon} w-5 h-5 flex items-center justify-center`}></i>
                  {isSidebarOpen && <span className="ml-3">{item.label}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar Toggle */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          >
            <i className={`${isSidebarOpen ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line'} w-5 h-5 flex items-center justify-center`}></i>
            {isSidebarOpen && <span className="ml-3 text-sm">Collapse</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm border-b border-gray-200 h-16">
          <div className="flex items-center justify-between h-full px-6">
            <div className="flex items-center">
              <h2 className="text-xl font-semibold text-gray-900">Admin Dashboard</h2>
            </div>

            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="p-2 text-gray-400 hover:text-gray-600 relative cursor-pointer">
                <i className="ri-notification-line w-5 h-5 flex items-center justify-center"></i>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
              </button>

              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
                >
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-medium text-sm">AD</span>
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-gray-900">Admin User</p>
                    <p className="text-xs text-gray-500">Kitengela Branch</p>
                  </div>
                  <i className="ri-arrow-down-s-line text-gray-400"></i>
                </button>

                {isProfileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="py-1">
                      <Link href="/admin/dashboard/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">
                        <i className="ri-user-line mr-2"></i>
                        Profile Settings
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
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>

        {/* Copyright Notice */}
        <div className="fixed bottom-2 right-2 text-[9px] text-gray-400 opacity-50 pointer-events-none z-50">
          © Benjamin K. Onchaga
        </div>
      </div>
    </div>
  );
}
