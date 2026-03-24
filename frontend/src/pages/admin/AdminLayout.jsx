import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, CalendarSync, Send, LogOut, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminLayout = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Vista General', path: '/admin', icon: LayoutDashboard },
    { name: 'Gestión de Usuarios', path: '/admin/users', icon: Users },
    { name: 'Gestión de Partidos', path: '/admin/matches', icon: CalendarSync },
    { name: 'Comunicaciones', path: '/admin/communications', icon: Send },
  ];

  return (
    <div className="flex bg-[#050B14] min-h-screen text-white overflow-hidden">
      {/* Sidebar Navigation */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="w-72 bg-black/50 border-r border-white/5 flex flex-col shadow-2xl z-20"
      >
        <div className="p-8 border-b border-white/5 flex items-center gap-3">
          <ShieldAlert className="text-mundialGold" size={32} />
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-mundialGold to-white text-transparent bg-clip-text">Admin Panel</h2>
            <p className="text-xs text-green-400">Sistema en línea</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-4">
          <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Módulos</p>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            const Icon = link.icon;

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                  ? 'bg-gradient-to-r from-mundialGold/20 to-transparent text-mundialGold border-l-2 border-mundialGold'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                <Icon size={20} className={isActive ? 'text-mundialGold' : ''} />
                <span className="font-medium">{link.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <Link to="/dashboard" className="flex items-center justify-center gap-2 p-3 text-sm text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
            <LogOut size={16} /> Salir del Panel Admin
          </Link>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative h-screen">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 bg-mundialBlue/40 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <div className="p-10 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
