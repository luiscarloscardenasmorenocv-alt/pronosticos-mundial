import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreatePool from './pages/CreatePool';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminCommunications from './pages/admin/AdminCommunications';
import AdminUsers from './pages/admin/AdminUsers';
import AdminMatches from './pages/admin/AdminMatches';

// --- Auto-Logout Hook ---
const useIdleTimer = (onIdle, idleTime = 30 * 60 * 1000) => {
  React.useEffect(() => {
    let timeoutId;

    const handleActivity = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(onIdle, idleTime);
    };

    // Listeners for user activity
    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('scroll', handleActivity);
    window.addEventListener('click', handleActivity);

    // Initial setting
    timeoutId = setTimeout(onIdle, idleTime);

    // Cleanup
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('scroll', handleActivity);
      window.removeEventListener('click', handleActivity);
    };
  }, [onIdle, idleTime]);
};

// --- Layouts ---
const UserLayout = ({ children }) => {
  const navigate = ReactRouterDOM.useNavigate ? ReactRouterDOM.useNavigate() : null; // Fallback handled differently
  // Implementation note: we use window.location for simplicity if outside router context, but we are inside Routes here.

  return (
    <div className="min-h-screen">
      <nav className="mb-8 p-4 bg-black/30 backdrop-blur-md sticky top-0 z-50 shadow-lg border-b border-white/10">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/dashboard">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-mundialGold to-yellow-200 text-transparent bg-clip-text drop-shadow-sm transition-transform hover:scale-105">
              Mundial 2026 Pollas
            </h1>
          </Link>
          <div className="space-x-4 flex items-center">
            <Link to="/admin" className="text-gray-400 hover:text-mundialGold transition-colors text-sm font-medium border border-gray-600 rounded-full px-3 py-1">Modo Admin</Link>
            <Link to="/login" className="text-red-400 hover:text-red-300 transition-colors font-medium text-sm">Cerrar Sesión</Link>
          </div>
        </div>
      </nav>
      <main className="container mx-auto px-4">
        {children}
      </main>
    </div>
  );
};

function App() {
  const handleIdle = React.useCallback(() => {
    console.log("Usuario inactivo por 30 minutos. Cerrando sesión...");
    localStorage.removeItem('userName');
    // Using window.location since useIdleTimer is inside App which doesn't have useNavigate yet
    window.location.href = '/login';
  }, []);

  useIdleTimer(handleIdle, 30 * 60 * 1000); // 30 minutes

  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User Routes */}
        <Route path="/dashboard" element={<UserLayout><Dashboard /></UserLayout>} />
        <Route path="/dashboard/create-pool" element={<UserLayout><CreatePool /></UserLayout>} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="communications" element={<AdminCommunications />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="matches" element={<AdminMatches />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
