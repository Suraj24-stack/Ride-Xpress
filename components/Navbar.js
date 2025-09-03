'use client';
import React, { useState } from 'react';
import { 
  Minus, 
  Square, 
  X, 
  User,
  Bell,
  Settings,
  Car
} from 'lucide-react';
import { useApp } from '../app/context/AppContext';

const Navbar = () => {
  const { currentUser } = useApp();
  const [notifications] = useState(3);

  // Window control handlers
  const handleMinimize = () => {
    if (window.electronAPI) {
      window.electronAPI.minimize();
    } else {
      console.log('Minimize clicked');
    }
  };

  const handleMaximize = () => {
    if (window.electronAPI) {
      window.electronAPI.maximize();
    } else {
      console.log('Maximize clicked');
      if (document.documentElement.requestFullscreen) {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen();
        } else {
          document.exitFullscreen();
        }
      }
    }
  };

  const handleClose = () => {
    if (window.electronAPI) {
      window.electronAPI.close();
    } else {
      console.log('Close clicked');
      if (confirm('Are you sure you want to close the application?')) {
        window.close();
      }
    }
  };

  return (
    <nav className="navbar bg-white border-b border-gray-200 shadow-sm h-12 flex items-center justify-between px-4 select-none">
      {/* Left Section - App Info */}
      <div className="flex items-center space-x-3">
        <Car size={20} className="text-blue-600" />
        <span className="font-semibold text-gray-800 text-sm">RideXpress</span>
      </div>

      {/* Right Section - User Controls & Window Controls */}
      <div className="flex items-center space-x-2">
        {/* Notifications */}
        {currentUser && (
          <>
            <button className="relative p-1 hover:bg-gray-100 rounded transition-colors" title="Notifications">
              <Bell size={16} className="text-gray-600" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>

            {/* Settings */}
            <button className="p-1 hover:bg-gray-100 rounded transition-colors" title="Settings">
              <Settings size={16} className="text-gray-600" />
            </button>

            {/* User Profile */}
            <div className="flex items-center space-x-2 px-2 py-1 hover:bg-gray-100 rounded transition-colors cursor-pointer">
              <User size={16} className="text-gray-600" />
              <span className="text-xs text-gray-700 max-w-20 truncate">
                {currentUser.name || currentUser.email}
              </span>
            </div>

            {/* Divider */}
            <div className="w-px h-6 bg-gray-300 mx-2"></div>
          </>
        )}

        {/* Window Controls */}
        <div className="window-controls flex items-center">
          {/* Minimize */}
          <button
            onClick={handleMinimize}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors"
            title="Minimize"
          >
            <Minus size={14} className="text-gray-600" />
          </button>

          {/* Maximize */}
          <button
            onClick={handleMaximize}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors"
            title="Maximize"
          >
            <Square size={14} className="text-gray-600" />
          </button>

          {/* Close */}
          <button
            onClick={handleClose}
            className="close-btn w-8 h-8 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
            title="Close"
          >
            <X size={14} className="text-gray-600" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;