
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function LoginContent() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Check if user just registered
    if (searchParams.get('registered') === 'true') {
      setSuccessMessage('Registration successful! Please sign in with your credentials.');
    }
  }, [searchParams]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Simulate login process with branch verification
    setTimeout(() => {
      // Demo login logic - in real app, this would authenticate with backend
      if (email === 'superadmin@bristolpark.com') {
        router.push('/super-admin/dashboard/overview');
      } else if (email === 'admin@bristolpark.com') {
        router.push('/admin/dashboard/overview');
      } else if (email.includes('@bristolpark.com')) {
        // All staff members go to the helpdesk system
        router.push('/helpdesk');
      } else {
        setError('Invalid email or password. Please try again.');
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-4xl" style={{ height: '85vh', minHeight: '700px', maxHeight: '900px' }}>
        <div className="flex h-full">
          {/* Left Side - Login Form */}
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="max-w-sm w-full">
              {/* Hospital Logo and Header */}
              <div className="text-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-hospital-line text-xl text-white"></i>
                </div>
                <h1 className="text-xl font-bold text-gray-800 mb-2">BRISTOL PARK HOSPITAL</h1>
                <p className="text-gray-600 text-sm">Welcome to Design Community</p>
                <p className="text-gray-500 text-sm mt-1">Use your credentials to log into your account. <span className="text-blue-600 font-medium">Admin</span></p>
              </div>

              {/* Success Message */}
              {successMessage && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center">
                    <i className="ri-check-circle-line text-green-600 mr-2"></i>
                    <p className="text-green-700 text-sm">{successMessage}</p>
                  </div>
                </div>
              )}

              {/* Login Form */}
              <div className="space-y-4">
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center">
                      <i className="ri-error-warning-line text-red-600 mr-2"></i>
                      <p className="text-red-700 text-sm">{error}</p>
                    </div>
                  </div>
                )}
                
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm"
                      placeholder=""
                      required
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Password
                      </label>
                      <Link href="/forgot-password" className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
                        Forgot Password?
                      </Link>
                    </div>
                    <input
                      type="password"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm"
                      placeholder=""
                      required
                    />
                    <div className="mt-2 text-xs text-gray-500 space-y-1">
                      <div className="flex items-center flex-wrap">
                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2"></span>
                        <span className="mr-2">Use 8+ characters</span>
                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full mx-1"></span>
                        <span>One uppercase</span>
                      </div>
                      <div className="flex items-center flex-wrap">
                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2"></span>
                        <span className="mr-2">One special character</span>
                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full mx-1"></span>
                        <span>One number</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="terms"
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                      By signing in, you agree to the <Link href="#" className="text-blue-600 hover:underline cursor-pointer">Terms of use</Link> and <Link href="#" className="text-blue-600 hover:underline cursor-pointer">Privacy Policy</Link>.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-blue-700 transition-all duration-200 disabled:opacity-50 whitespace-nowrap cursor-pointer text-sm"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Signing In...
                      </div>
                    ) : (
                      'Sign In'
                    )}
                  </button>
                </form>

                {/* Demo Credentials */}
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-800 mb-2">Demo Accounts:</h3>
                  <div className="text-xs text-gray-600 space-y-1">
                    <p><strong>Super Admin:</strong> superadmin@bristolpark.com / superadmin123</p>
                    <p><strong>Admin:</strong> admin@bristolpark.com / admin123</p>
                    <p><strong>Reception:</strong> reception@bristolpark.com / reception123</p>
                    <p><strong>Doctor:</strong> doctor@bristolpark.com / doctor123</p>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    Don't have an account? <Link href="/register" className="text-blue-600 hover:underline cursor-pointer font-medium">Sign Up</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="flex-1 relative">
            <img
              src="https://readdy.ai/api/search-image?query=Professional%20African%20doctor%20in%20white%20coat%20with%20stethoscope%20smiling%20warmly%20at%20camera%2C%20wearing%20patterned%20shirt%20under%20medical%20coat%2C%20hospital%20setting%20background%2C%20medical%20professional%20portrait%2C%20clean%20modern%20healthcare%20environment%2C%20natural%20lighting%2C%20confident%20and%20approachable%20demeanor&width=600&height=800&seq=bristol-doctor-login-compact&orientation=portrait"
              alt="Bristol Park Hospital Doctor"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-4 right-4">
              <div className="bg-white rounded-lg shadow-lg p-3 max-w-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-hospital-line text-blue-600 text-lg"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">Bristol Park</h3>
                    <p className="text-xs text-gray-600">Specialist Hospital</p>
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

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
