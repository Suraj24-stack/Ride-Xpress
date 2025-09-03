'use client';
import { useState } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

const AuthPage = () => {
  const [authMode, setAuthMode] = useState('login');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="text-center p-8 pb-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="mb-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-2xl font-bold">RX</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2">RideXpress</h1>
          <p className="text-blue-100">Your premium ride service</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-gray-50">
          <button
            onClick={() => setAuthMode('login')}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
              authMode === 'login'
                ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setAuthMode('register')}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
              authMode === 'register'
                ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Register
          </button>
        </div>

        {/* Form Content */}
        <div className="p-8">
          {authMode === 'login' ? <LoginForm /> : <RegisterForm />}
        </div>

        {/* Demo Credentials */}
        <div className="p-6 pt-0">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium text-gray-800 mb-3 text-sm">Demo Credentials:</h3>
            <div className="space-y-2 text-xs text-gray-600">
              <div className="flex justify-between">
                <span className="font-medium">User:</span>
                <span>user@example.com / password</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Driver:</span>
                <span>driver@example.com / password</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Admin:</span>
                <span>admin@example.com / password</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-8 py-4 text-center text-xs text-gray-500">
          <p>© 2024 RideXpress. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;