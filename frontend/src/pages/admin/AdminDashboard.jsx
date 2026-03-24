import React from 'react';
import { Users, Activity, Target, ShieldCheck, TrendingUp, DollarSign, Database, Server } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-white to-gray-400 text-transparent bg-clip-text drop-shadow-lg">Centro de Comando</h1>
          <p className="text-sm text-gray-400 font-medium mt-1 flex items-center gap-2"><Server size={14} /> Plataforma Activa - Versión 2.0</p>
        </div>
        <button className="bg-white/10 hover:bg-white/20 border border-white/20 px-6 py-2 rounded-xl text-white font-bold transition-all shadow-lg flex items-center gap-2 text-sm">
          <Database size={16} /> Descargar Backup BD
        </button>
      </div>

      {/* Primary Global Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          { title: "Usuarios Totales", val: "1,245", trend: "+12% intermensual", icon: Users, color: "text-blue-400", bg: "bg-gradient-to-br from-blue-500/20 to-blue-900/10", border: "border-blue-500/20" },
          { title: "Grupos de Pollas", val: "156", trend: "14 nuevos hoy", icon: ShieldCheck, color: "text-mundialGold", bg: "bg-gradient-to-br from-yellow-500/20 to-yellow-900/10", border: "border-mundialGold/30" },
          { title: "Pronósticos Inyectados", val: "8,932", trend: "Pico de actividad alto", icon: Target, color: "text-green-400", bg: "bg-gradient-to-br from-green-500/20 to-green-900/10", border: "border-green-500/20" },
          { title: "Ingresos Brutos (Pro)", val: "$1,450", trend: "Plan premium activo", icon: DollarSign, color: "text-purple-400", bg: "bg-gradient-to-br from-purple-500/20 to-purple-900/10", border: "border-purple-500/20" }
        ].map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i}
            className={`rounded-2xl p-6 border ${stat.border} ${stat.bg} backdrop-blur-xl shadow-xl hover:-translate-y-1 transition-transform`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-black/40 shadow-inner">
                <stat.icon size={24} className={stat.color} />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded bg-black/40 ${stat.color} border border-white/5`}>{stat.trend}</span>
            </div>
            <p className="text-gray-300 text-sm font-bold uppercase tracking-wider mb-1">{stat.title}</p>
            <h3 className="text-4xl font-black text-white">{stat.val}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

        {/* CSS Simulated Chart - Engagement Analytics */}
        <div className="lg:col-span-2 bg-black/40 border border-white/10 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-mundialBlue/30 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="flex justify-between items-end mb-8 relative z-10">
            <div>
              <h3 className="text-2xl font-black flex items-center gap-2 text-white"><Activity className="text-blue-400" /> Tráfico Concurrente</h3>
              <p className="text-gray-400 text-sm mt-1">Sesiones de usuarios en los últimos 7 días previos al inicio del mundial.</p>
            </div>
            <div className="hidden sm:flex bg-white/5 border border-white/10 p-1 rounded-lg">
              <button className="px-4 py-1.5 rounded-md bg-white/10 text-white text-xs font-bold shadow-sm">7D</button>
              <button className="px-4 py-1.5 rounded-md text-gray-400 hover:text-white text-xs font-bold transition-colors">1M</button>
            </div>
          </div>

          <div className="h-48 sm:h-64 flex items-end justify-between gap-1 sm:gap-2 pb-6 border-b border-white/10 relative z-10">
            {/* Y-Axis lines absolute */}
            <div className="absolute inset-0 flex flex-col justify-between pb-6 pointer-events-none opacity-20 z-0">
              <div className="border-b border-dashed border-white w-full h-0"></div>
              <div className="border-b border-dashed border-white w-full h-0"></div>
              <div className="border-b border-dashed border-white w-full h-0"></div>
            </div>

            {/* CSS Bars */}
            {[45, 60, 30, 80, 50, 95, 75].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center justify-end h-full z-10 group relative">
                <div className="opacity-0 group-hover:opacity-100 absolute -top-10 bg-white text-black text-xs font-bold px-2 py-1 rounded transition-opacity shadow-lg">
                  {h * 12} usr
                </div>
                <div
                  className="w-full max-w-[40px] bg-gradient-to-t from-mundialBlue via-blue-500 to-blue-300 rounded-t-sm shadow-[0_0_15px_rgba(59,130,246,0.3)] group-hover:from-mundialGold group-hover:to-yellow-400 transition-colors"
                  style={{ height: `${h}%` }}
                ></div>
                <span className="text-xs text-gray-400 mt-2 font-bold">{['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'][i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Feed Event Logs */}
        <div className="bg-gradient-to-b from-black/60 to-black/40 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col shadow-xl overflow-hidden">
          <h3 className="text-xl font-black mb-6 flex items-center gap-2"><TrendingUp className="text-green-400" /> Audit Logs (En Vivo)</h3>

          <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            {[
              { type: 'register', user: 'Carlos Silva', time: 'Hace 2 min', color: 'bg-blue-500', text: 'Nueva cuenta registrada' },
              { type: 'payment', user: 'Oficina Marketing', time: 'Hace 15 min', color: 'bg-purple-500', text: 'Suscripción Premium $20' },
              { type: 'prediction', user: 'Ana Paula', time: 'Hace 28 min', color: 'bg-green-500', text: 'Pronóstico Guardado (ARG v MEX)' },
              { type: 'group', user: 'Familia Díaz', time: 'Hace 1 hora', color: 'bg-mundialGold', text: 'Polla Grupal Creada' },
              { type: 'alert', user: 'Sistema', time: 'Hace 3 hrs', color: 'bg-red-500', text: 'CronJob de Correos ejecutado' },
            ].map((log, i) => (
              <div key={i} className="flex gap-4 items-start bg-white/5 p-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group">
                <div className={`mt-1 w-2.5 h-2.5 rounded-full ${log.color} shadow-[0_0_8px_currentColor] shrink-0`}></div>
                <div>
                  <p className="font-bold text-sm text-white">{log.text}</p>
                  <p className="text-xs text-gray-400 mt-1 font-medium">{log.user}</p>
                </div>
                <span className="ml-auto text-[10px] text-gray-500 font-mono whitespace-nowrap">{log.time}</span>
              </div>
            ))}
          </div>

          <button className="w-full mt-6 py-3 bg-white/5 hover:bg-white/10 text-white font-bold text-sm rounded-xl transition-colors border border-white/10">
            Ver Log Completo
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
