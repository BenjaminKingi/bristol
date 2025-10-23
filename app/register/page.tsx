
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Branch {
  id: string;
  name: string;
  location: string;
  status: 'active' | 'inactive' | 'maintenance';
}

interface Department {
  id: string;
  name: string;
}

export default function StaffRegistration() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    department: '',
    branch: '',
  });
  const [branches, setBranches] = useState<Branch[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const router = useRouter();

  useEffect(() => {
    // Mock branches data - in real app, fetch from API
    setBranches([
      { id: '1', name: 'Bristol Park Hospital - Kitengela', location: 'Kitengela', status: 'active' },
      { id: '2', name: 'Bristol Park Hospital - Fedha', location: 'Fedha', status: 'active' },
      { id: '3', name: 'Bristol Park Hospital - Tassia', location: 'Tassia', status: 'active' },
      { id: '4', name: 'Bristol Park Hospital - Utawala', location: 'Utawala', status: 'active' },
      { id: '5', name: 'Bristol Park Hospital - Machakos', location: 'Machakos', status: 'active' },
    ]);

    // Mock departments data
    setDepartments([
      { id: '1', name: 'Nursing' },
      { id: '2', name: 'Emergency Medicine' },
      { id: '3', name: 'Radiology' },
      { id: '4', name: 'Laboratory' },
      { id: '5', name: 'Pharmacy' },
      { id: '6', name: 'Administration' },
      { id: '7', name: 'IT Support' },
      { id: '8', name: 'Facilities' },
      { id: '9', name: 'Security' },
      { id: '10', name: 'Housekeeping' },
    ]);
  }, []);

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.branch) {
      newErrors.branch = 'Please select a branch';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simulate registration process
    setTimeout(() => {
      // In real app, this would register with backend and store branch assignment
      console.log('Staff registration:', {
        ...formData,
        branchId: formData.branch,
        departmentId: formData.department,
      });
      
      // Redirect to login page after successful registration
      router.push('/?registered=true');
      setIsLoading(false);
    }, 2000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-4 px-4">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-3xl" style={{ minHeight: '560px' }}>
        <div className="flex h-full min-h-[560px]">
          {/* Left Side - Registration Form */}
          <div className="flex-1 flex items-center justify-center py-6 px-6">
            <div className="max-w-sm w-full">
              {/* Hospital Logo and Header */}
              <div className="text-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="ri-hospital-line text-lg text-white"></i>
                </div>
                <h1 className="text-lg font-bold text-gray-800 mb-2">BRISTOL PARK HOSPITAL</h1>
                <p className="text-gray-600 text-sm">Join Our Healthcare Team</p>
                <p className="text-gray-500 text-xs mt-1">Create your staff account to get started</p>
              </div>

              {/* Registration Form */}
              <div className="space-y-3">
                <h2 className="text-base font-semibold text-gray-800 mb-3 text-center">Create Staff Account</h2>
                
                <form onSubmit={handleSubmit} className="space-y-3">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm ${
                        errors.fullName ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your full name"
                    />
                    {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm ${
                        errors.email ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your email address"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Password */}
                  <div>
                    <label htmlFor="password" className="block text-xs font-medium text-gray-700 mb-1">
                      Password *
                    </label>
                    <input
                      type="password"
                      id="password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm ${
                        errors.password ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Create a password"
                    />
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label htmlFor="confirmPassword" className="block text-xs font-medium text-gray-700 mb-1">
                      Confirm Password *
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm ${
                        errors.confirmPassword ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Confirm your password"
                    />
                    {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
                  </div>

                  {/* Branch Selection */}
                  <div>
                    <label htmlFor="branch" className="block text-xs font-medium text-gray-700 mb-1">
                      Hospital Branch *
                    </label>
                    <select
                      id="branch"
                      value={formData.branch}
                      onChange={(e) => handleInputChange('branch', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors pr-8 text-sm ${
                        errors.branch ? 'border-red-300' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select your branch</option>
                      {branches.filter(branch => branch.status === 'active').map((branch) => (
                        <option key={branch.id} value={branch.id}>
                          {branch.name}
                        </option>
                      ))}
                    </select>
                    {errors.branch && <p className="text-red-500 text-xs mt-1">{errors.branch}</p>}
                  </div>

                  {/* Department Selection */}
                  <div>
                    <label htmlFor="department" className="block text-xs font-medium text-gray-700 mb-1">
                      Department (Optional)
                    </label>
                    <select
                      id="department"
                      value={formData.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors pr-8 text-sm"
                    >
                      <option value="">Select your department</option>
                      {departments.map((department) => (
                        <option key={department.id} value={department.id}>
                          {department.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-all duration-200 disabled:opacity-50 whitespace-nowrap cursor-pointer mt-4 text-sm"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Creating Account...
                      </div>
                    ) : (
                      'Create Account'
                    )}
                  </button>
                </form>

                <div className="text-center mt-3">
                  <p className="text-xs text-gray-600">
                    Already have an account?{' '}
                    <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer">
                      Sign In
                    </Link>
                  </p>
                </div>

                {/* Registration Info */}
                <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                  <h3 className="text-xs font-medium text-blue-800 mb-1">Registration Information:</h3>
                  <div className="text-xs text-blue-700 space-y-1">
                    <p>• Select the hospital branch where you work</p>
                    <p>• Your account will be linked to your chosen branch</p>
                    <p>• Contact your administrator if you need to change branches</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="flex-1 relative">
            <img
              src="https://readdy.ai/api/search-image?query=Professional%20African%20female%20nurse%20in%20white%20uniform%20with%20stethoscope%20smiling%20warmly%20at%20camera%2C%20wearing%20medical%20scrubs%20and%20cap%2C%20hospital%20setting%20background%2C%20healthcare%20professional%20portrait%2C%20clean%20modern%20medical%20environment%2C%20natural%20lighting%2C%20confident%20and%20welcoming%20demeanor%2C%20registration%20and%20onboarding%20theme&width=420&height=560&seq=bristol-nurse-register-compact&orientation=portrait"
              alt="Bristol Park Hospital Nurse"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-4 right-4">
              <div className="bg-white rounded-lg shadow-lg p-3 max-w-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-user-add-line text-blue-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">Join Our Team</h3>
                    <p className="text-xs text-gray-600">Bristol Park Hospital</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
