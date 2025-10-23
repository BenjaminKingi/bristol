'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('email', email);

      const response = await fetch('https://readdy.ai/api/form/submit/forgot-password', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        setError('Failed to send reset email. Please try again.');
      }
    } catch (error) {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-md">
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-mail-check-line text-2xl text-green-600"></i>
            </div>
            <h1 className="text-xl font-bold text-gray-800 mb-2">Check Your Email</h1>
            <p className="text-gray-600 text-sm mb-6">
              We've sent a password reset link to <strong>{email}</strong>
            </p>
            <div className="space-y-3">
              <p className="text-xs text-gray-500">
                Didn't receive the email? Check your spam folder or try again.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setEmail('');
                }}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium cursor-pointer"
              >
                Try different email
              </button>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-200">
              <Link href="/" className="text-blue-600 hover:text-blue-800 text-sm font-medium cursor-pointer">
                Back to Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-4xl" style={{ height: '85vh', minHeight: '700px', maxHeight: '900px' }}>
        <div className="flex h-full">
          {/* Left Side - Forgot Password Form */}
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="max-w-sm w-full">
              {/* Hospital Logo and Header */}
              <div className="text-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-hospital-line text-xl text-white"></i>
                </div>
                <h1 className="text-xl font-bold text-gray-800 mb-2">BRISTOL PARK HOSPITAL</h1>
                <p className="text-gray-600 text-sm">Reset Your Password</p>
                <p className="text-gray-500 text-sm mt-1">Enter your email to receive reset instructions</p>
              </div>

              {/* Forgot Password Form */}
              <div className="space-y-4">
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center">
                      <i className="ri-error-warning-line text-red-600 mr-2"></i>
                      <p className="text-red-700 text-sm">{error}</p>
                    </div>
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-4" data-readdy-form id="forgot-password-form">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm"
                      placeholder="Enter your email address"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Enter the email address associated with your Bristol Park Hospital account
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || !email.trim()}
                    className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-blue-700 transition-all duration-200 disabled:opacity-50 whitespace-nowrap cursor-pointer text-sm"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Sending Reset Link...
                      </div>
                    ) : (
                      'Send Reset Link'
                    )}
                  </button>
                </form>

                {/* Help Information */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="text-sm font-medium text-blue-800 mb-2">Need Help?</h3>
                  <div className="text-xs text-blue-700 space-y-1">
                    <p>• Make sure to use your hospital email address</p>
                    <p>• Check your spam/junk folder for the reset email</p>
                    <p>• Contact IT support if you continue having issues</p>
                    <p>• Reset links expire after 24 hours for security</p>
                  </div>
                </div>

                <div className="text-center space-y-2">
                  <p className="text-sm text-gray-600">
                    Remember your password?{' '}
                    <Link href="/" className="text-blue-600 hover:underline cursor-pointer font-medium">
                      Sign In
                    </Link>
                  </p>
                  <p className="text-sm text-gray-600">
                    Need an account?{' '}
                    <Link href="/register" className="text-blue-600 hover:underline cursor-pointer font-medium">
                      Register
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="flex-1 relative">
            <img
              src="https://readdy.ai/api/search-image?query=Professional%20African%20healthcare%20worker%20in%20medical%20scrubs%20looking%20thoughtful%20and%20concerned%2C%20holding%20tablet%20or%20clipboard%2C%20hospital%20corridor%20background%2C%20password%20reset%20and%20security%20theme%2C%20clean%20modern%20medical%20environment%2C%20natural%20lighting%2C%20professional%20demeanor%2C%20technology%20and%20healthcare%20integration&width=600&height=800&seq=bristol-forgot-password&orientation=portrait"
              alt="Bristol Park Hospital Staff"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-4 right-4">
              <div className="bg-white rounded-lg shadow-lg p-3 max-w-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-lock-password-line text-blue-600 text-lg"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">Secure Reset</h3>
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