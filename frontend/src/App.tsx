import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './stores/authStore';

// Pages
import Login from './pages/shared/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminLayout from './components/shared/AdminLayout';
import CadastroTutor from './pages/admin/CadastroTutor';
import CadastroPet from './pages/admin/CadastroPet';
import CadastroVeterinario from './pages/admin/CadastroVeterinario';
import TutorDashboard from './pages/tutor/Dashboard';

// Protected Route Component
function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: string[] }) {
  const { isAuthenticated, isLoading, user } = useAuthStore();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.roleName)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}

function App() {
  const loadUser = useAuthStore((state) => state.loadUser);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        
        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={['admin', 'veterinario', 'atendente']}>
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/tutores/novo"
          element={
            <ProtectedRoute allowedRoles={['admin', 'atendente']}>
              <AdminLayout>
                <CadastroTutor />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/pets/novo"
          element={
            <ProtectedRoute allowedRoles={['admin', 'atendente']}>
              <AdminLayout>
                <CadastroPet />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/veterinarios/novo"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminLayout>
                <CadastroVeterinario />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        
        {/* Tutor Routes */}
        <Route
          path="/tutor/dashboard"
          element={
            <ProtectedRoute allowedRoles={['tutor']}>
              <TutorDashboard />
            </ProtectedRoute>
          }
        />
        
        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* 404 */}
        <Route path="*" element={<div className="p-8 text-center">Página não encontrada</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

