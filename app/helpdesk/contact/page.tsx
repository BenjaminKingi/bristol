
'use client';

import { useState } from 'react';
import StaffHeader from '../../components/StaffHeader';
import Link from 'next/link';

export default function ContactIT() {
  const [selectedMethod, setSelectedMethod] = useState('phone');
  const [urgency, setUrgency] = useState('normal');
  const [showEmergencyInfo, setShowEmergencyInfo] = useState(false);

  const contactMethods = [
    {
      id: 'phone',
      name: 'Phone Support',
      icon: 'ri-phone-line',
      description: 'Speak directly with IT support staff',
      availability: '24/7 for emergencies, 8 AM - 6 PM for general support',
      responseTime: 'Immediate',
      number: '(555) 123-4567'
    },
    {
      id: 'email',
      name: 'Email Support',
      icon: 'ri-mail-line',
      description: 'Send detailed descriptions and attachments',
      availability: 'Responses within 2-4 hours during business hours',
      responseTime: '2-4 hours',
      email: 'itsupport@bristolpark.hospital'
    },
    {
      id: 'chat',
      name: 'Live Chat',
      icon: 'ri-chat-3-line',
      description: 'Quick questions and immediate assistance',
      availability: '8 AM - 6 PM, Monday - Friday',
      responseTime: '< 5 minutes',
      status: 'online'
    },
    {
      id: 'remote',
      name: 'Remote Assistance',
      icon: 'ri-computer-line',
      description: 'Screen sharing for complex technical issues',
      availability: 'By appointment, 8 AM - 6 PM',
      responseTime: '15-30 minutes',
      note: 'Requires prior approval'
    }
  ];

  const itStaff = [
    {
      name: 'Michael Chen',
      role: 'IT Support Manager',
      department: 'Information Technology',
      phone: '(555) 123-4567 ext. 101',
      email: 'michael.chen@bristolpark.hospital',
      specialties: ['Network Issues', 'Server Management', 'Security'],
      availability: 'Monday - Friday, 7 AM - 7 PM',
      image: 'https://readdy.ai/api/search-image?query=professional%20asian%20male%20IT%20manager%20in%20hospital%20setting%20wearing%20business%20casual%20attire%20with%20confident%20expression%20and%20modern%20office%20background&width=400&height=400&seq=it1&orientation=squarish'
    },
    {
      name: 'Sarah Williams',
      role: 'Desktop Support Specialist',
      department: 'Information Technology',
      phone: '(555) 123-4567 ext. 102',
      email: 'sarah.williams@bristolpark.hospital',
      specialties: ['Computer Hardware', 'Software Installation', 'Printer Issues'],
      availability: 'Monday - Friday, 8 AM - 6 PM',
      image: 'https://readdy.ai/api/search-image?query=professional%20female%20IT%20specialist%20in%20hospital%20environment%20wearing%20business%20attire%20with%20friendly%20smile%20and%20technical%20equipment%20background&width=400&height=400&seq=it2&orientation=squarish'
    },
    {
      name: 'David Rodriguez',
      role: 'Network Administrator',
      department: 'Information Technology',
      phone: '(555) 123-4567 ext. 103',
      email: 'david.rodriguez@bristolpark.hospital',
      specialties: ['WiFi Connectivity', 'Network Security', 'VPN Access'],
      availability: 'Monday - Friday, 9 AM - 5 PM',
      image: 'https://readdy.ai/api/search-image?query=professional%20hispanic%20male%20network%20administrator%20in%20modern%20hospital%20IT%20department%20with%20servers%20and%20networking%20equipment%20background&width=400&height=400&seq=it3&orientation=squarish'
    },
    {
      name: 'Emily Foster',
      role: 'Medical Systems Specialist',
      department: 'Biomedical Engineering',
      phone: '(555) 123-4567 ext. 104',
      email: 'emily.foster@bristolpark.hospital',
      specialties: ['Medical Equipment', 'EMR Systems', 'Device Integration'],
      availability: 'Monday - Friday, 8 AM - 6 PM',
      image: 'https://readdy.ai/api/search-image?query=professional%20female%20biomedical%20engineer%20in%20hospital%20setting%20with%20medical%20equipment%20and%20technology%20background%20wearing%20lab%20coat&width=400&height=400&seq=it4&orientation=squarish'
    }
  ];

  const emergencyContacts = [
    {
      type: 'Critical System Failure',
      number: '(555) 911-TECH',
      description: 'EMR down, network outage, security breach'
    },
    {
      type: 'Medical Equipment Emergency',
      number: '(555) 911-BIOMED',
      description: 'Life support systems, monitoring equipment'
    },
    {
      type: 'Security Incident',
      number: '(555) 911-SEC',
      description: 'Data breach, unauthorized access, cyber attack'
    }
  ];

  const quickActions = [
    {
      title: 'Password Reset',
      description: 'Reset your workstation or email password',
      icon: 'ri-lock-password-line',
      action: 'Self-service portal available 24/7',
      link: '#'
    },
    {
      title: 'Software Request',
      description: 'Request new software installation',
      icon: 'ri-download-cloud-line',
      action: 'Submit request form',
      link: '#'
    },
    {
      title: 'Hardware Issue',
      description: 'Report broken or malfunctioning equipment',
      icon: 'ri-tools-line',
      action: 'Create support ticket',
      link: '/helpdesk'
    },
    {
      title: 'Network Problems',
      description: 'WiFi, internet, or connectivity issues',
      icon: 'ri-wifi-line',
      action: 'Run network diagnostics',
      link: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <StaffHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-gray-900">Contact IT Support</h1>
          </div>
          <p className="text-gray-600">Get help from our technical support team</p>
        </div>

        {/* Emergency Alert */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
          <div className="flex items-start">
            <i className="ri-alarm-warning-line text-red-500 text-xl mr-3 mt-0.5"></i>
            <div className="flex-1">
              <h3 className="text-red-800 font-semibold mb-2">Emergency Support</h3>
              <p className="text-red-700 text-sm mb-3">
                For critical system failures, medical equipment emergencies, or security incidents, use emergency contacts below.
              </p>
              <button
                onClick={() => setShowEmergencyInfo(!showEmergencyInfo)}
                className="text-red-600 hover:text-red-800 text-sm font-medium cursor-pointer"
              >
                {showEmergencyInfo ? 'Hide' : 'Show'} Emergency Contacts
                <i className={`ri-arrow-${showEmergencyInfo ? 'up' : 'down'}-s-line ml-1`}></i>
              </button>
              
              {showEmergencyInfo && (
                <div className="mt-4 space-y-3">
                  {emergencyContacts.map((contact, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 border border-red-200">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-red-800">{contact.type}</h4>
                          <p className="text-red-600 text-sm">{contact.description}</p>
                        </div>
                        <a href={`tel:${contact.number}`} className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 cursor-pointer whitespace-nowrap">
                          {contact.number}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Methods */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Choose Contact Method</h2>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {contactMethods.map((method) => (
                  <div
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedMethod === method.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        selectedMethod === method.id ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                      }`}>
                        <i className={`${method.icon} text-lg`}></i>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{method.name}</h3>
                        <p className="text-gray-600 text-sm mb-2">{method.description}</p>
                        <div className="text-xs text-gray-500">
                          <div className="mb-1">
                            <i className="ri-time-line mr-1"></i>
                            {method.responseTime}
                          </div>
                          <div>
                            <i className="ri-calendar-line mr-1"></i>
                            {method.availability}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact Details */}
              <div className="bg-gray-50 rounded-lg p-6">
                {selectedMethod === 'phone' && (
                  <div className="text-center">
                    <i className="ri-phone-line text-4xl text-blue-600 mb-4"></i>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Call IT Support</h3>
                    <a href="tel:(555) 123-4567" className="text-2xl font-bold text-blue-600 hover:text-blue-800 cursor-pointer">
                      (555) 123-4567
                    </a>
                    <p className="text-gray-600 text-sm mt-2">Available 24/7 for emergencies</p>
                  </div>
                )}

                {selectedMethod === 'email' && (
                  <div className="text-center">
                    <i className="ri-mail-line text-4xl text-blue-600 mb-4"></i>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Email IT Support</h3>
                    <a href="mailto:itsupport@bristolpark.hospital" className="text-lg font-semibold text-blue-600 hover:text-blue-800 cursor-pointer">
                      itsupport@bristolpark.hospital
                    </a>
                    <p className="text-gray-600 text-sm mt-2">Include detailed description and screenshots</p>
                  </div>
                )}

                {selectedMethod === 'chat' && (
                  <div className="text-center">
                    <i className="ri-chat-3-line text-4xl text-blue-600 mb-4"></i>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Live Chat Support</h3>
                    <div className="flex items-center justify-center mb-4">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-green-600 font-medium">Support team is online</span>
                    </div>
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 cursor-pointer whitespace-nowrap">
                      Start Chat Session
                    </button>
                  </div>
                )}

                {selectedMethod === 'remote' && (
                  <div className="text-center">
                    <i className="ri-computer-line text-4xl text-blue-600 mb-4"></i>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Remote Assistance</h3>
                    <p className="text-gray-600 text-sm mb-4">Allow IT staff to access your computer remotely</p>
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 cursor-pointer whitespace-nowrap">
                      Request Remote Session
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <i className={`${action.icon} text-blue-600 text-lg`}></i>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                        <p className="text-gray-600 text-sm mb-2">{action.description}</p>
                        <Link href={action.link} className="text-blue-600 hover:text-blue-800 text-sm font-medium cursor-pointer">
                          {action.action} <i className="ri-arrow-right-line ml-1"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* IT Staff Directory */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">IT Support Team</h2>
              <div className="space-y-6">
                {itStaff.map((staff, index) => (
                  <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                    <div className="flex items-start space-x-3">
                      <img
                        src={staff.image}
                        alt={staff.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900">{staff.name}</h3>
                        <p className="text-blue-600 text-sm">{staff.role}</p>
                        <p className="text-gray-500 text-xs mb-2">{staff.department}</p>
                        
                        <div className="space-y-1 text-xs text-gray-600">
                          <div className="flex items-center">
                            <i className="ri-phone-line mr-1"></i>
                            <a href={`tel:${staff.phone}`} className="hover:text-blue-600 cursor-pointer">
                              {staff.phone}
                            </a>
                          </div>
                          <div className="flex items-center">
                            <i className="ri-mail-line mr-1"></i>
                            <a href={`mailto:${staff.email}`} className="hover:text-blue-600 cursor-pointer">
                              {staff.email}
                            </a>
                          </div>
                          <div className="flex items-center">
                            <i className="ri-time-line mr-1"></i>
                            <span>{staff.availability}</span>
                          </div>
                        </div>

                        <div className="mt-2">
                          <p className="text-xs text-gray-500 mb-1">Specialties:</p>
                          <div className="flex flex-wrap gap-1">
                            {staff.specialties.map((specialty, idx) => (
                              <span key={idx} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                                {specialty}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Support Hours */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Support Hours</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monday - Friday</span>
                  <span className="font-medium">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Saturday</span>
                  <span className="font-medium">9:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunday</span>
                  <span className="font-medium">Emergency Only</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">After Hours</span>
                  <span className="font-medium">Emergency Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
