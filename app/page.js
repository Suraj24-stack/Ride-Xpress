'use client';
import { useApp } from './context/AppContext';
// import { useRouter } from 'next/navigation';
// import { useEffect } from 'react';
import LoadingSpinner from '../components/common/LoadingSpinner';
import AuthPage from '../components/auth/Authpage';
import UserDashboard from '../components/user/UserDashboard';
import DriverDashboard from '../components/driver/DriverDashboard';
import AdminDashboard from '../components/admin/AdminDashboard';

export default function Home() {
  const { currentUser, loading } = useApp();

  if (loading) {
    return <LoadingSpinner />;
  }

  // If no user is logged in, show authentication page
  if (!currentUser) {
    return <AuthPage />;
  }

  // Route to appropriate dashboard based on user type
  switch (currentUser.type) {
    case 'user':
      return <UserDashboard />;
    case 'rider':
      return <DriverDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <AuthPage />;
  }
}