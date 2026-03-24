import React, { useState } from 'react';
import { Search, Filter, MoreVertical, ShieldAlert, CheckCircle, XCircle } from 'lucide-react';

const AdminUsers = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const users = [
    { id: 1, name: 'Juan Pérez', email: 'juan@email.com', groups: 3, status: 'Active', role: 'user', points: 145 },
    { id: 2, name: 'María Gómez', email: 'maria@email.com', groups: 1, status: 'Active', role: 'user', points: 120 },
    { id: 3, name: 'Carlos Díaz', email: 'carlos@email.com', groups: 5, status: 'Suspended', role: 'user', points: 89 },
    { id: 4, name: 'Administrador Principal', email: 'admin@mundial.com', groups: 0, status: 'Active', role: 'admin', points: 0 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Gestión de Usuarios</h1>
        <button className="bg-mundialGold text-mundialBlue px-4 py-2 rounded-lg font-bold hover:bg-yellow-400 transition-colors">
          Exportar CSV
        </button>
      </div>

      <div className="bg-black/40 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md">

        {/* Toolbar */}
        <div className="p-4 border-b border-white/10 flex flex-col md:flex-row gap-4 justify-between items-center bg-white/5">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Buscar por nombre o correo..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-mundialGold"
            />
          </div>

          <button className="flex items-center gap-2 px-4 py-2 bg-black border border-white/20 rounded-xl text-gray-300 hover:text-white transition-colors">
            <Filter size={18} /> Filtros
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-black/60 border-b border-white/10 text-xs uppercase text-gray-400">
                <th className="p-4 font-bold">Usuario</th>
                <th className="p-4 font-bold">Contacto</th>
                <th className="p-4 font-bold">Rol</th>
                <th className="p-4 font-bold">Puntos</th>
                <th className="p-4 font-bold">Estado</th>
                <th className="p-4 text-center font-bold">Acción</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${user.role === 'admin' ? 'bg-mundialGold/20 text-mundialGold' : 'bg-mundialBlue text-white'}`}>
                        {user.name.charAt(0)}
                      </div>
                      <span className="font-bold">{user.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-gray-400 text-sm">{user.email}</td>
                  <td className="p-4">
                    {user.role === 'admin'
                      ? <span className="flex items-center gap-1 text-xs font-bold text-mundialGold bg-mundialGold/10 px-2 py-1 rounded"><ShieldAlert size={12} /> Admin</span>
                      : <span className="text-xs font-bold text-gray-400 bg-white/10 px-2 py-1 rounded">User</span>
                    }
                  </td>
                  <td className="p-4 font-mono font-bold text-sm">{user.points}</td>
                  <td className="p-4">
                    {user.status === 'Active'
                      ? <span className="flex items-center gap-1 text-xs font-bold text-green-400"><CheckCircle size={14} /> Activo</span>
                      : <span className="flex items-center gap-1 text-xs font-bold text-red-500"><XCircle size={14} /> Suspendido</span>
                    }
                  </td>
                  <td className="p-4 text-center">
                    <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-white/10 text-sm text-gray-400 flex justify-between items-center bg-white/5">
          <span>Mostrando 1 a 4 de 1,245 usuarios</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-white/20 rounded-md hover:bg-white/10 disabled:opacity-50 text-white" disabled>Anterior</button>
            <button className="px-3 py-1 border border-white/20 rounded-md hover:bg-white/10 text-white">Siguiente</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
