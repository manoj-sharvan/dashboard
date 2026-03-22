import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { ProtectedRoute } from './shared/components/ProtectedRoute';
import { Spinner } from './shared/components/ui/Spinner';

// Lazy load feature pages
const LoginPage = lazy(() => import('./features/auth/LoginPage').then(module => ({ default: module.LoginPage })));
const DashboardPage = lazy(() => import('./features/dashboard/DashboardPage'));
const UsersPage = lazy(() => import('./features/users/UsersPage'));
const SettingsPage = lazy(() => import('./features/settings/SettingsPage'));

// Fallback component while lazy loading
const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <Spinner size="lg" />
  </div>
);

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/users" element={<UsersPage />} />
            
            {/* Admin-only Routes defined in ProtectedRoute & withAuth */}
            <Route path="/settings" element={<SettingsPage />} />
            
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Route>

        {/* 404 Catch-all */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;
