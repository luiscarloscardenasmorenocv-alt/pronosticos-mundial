import React, { useState } from 'react';
import { Calendar, ShieldAlert, Zap, Globe, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminMatches = () => {
  const [isSyncing, setIsSyncing] = useState(false);

  const handleApiSync = () => {
    setIsSyncing(true);
    // Simulate API connection to an external sports API (e.g., API-Football)
    setTimeout(() => {
      setIsSyncing(false);
      alert("✅ ¡Resultados sincronizados con la API Externa! 4 partidos actualizados.");
    }, 2500);
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Gestión Automatizada de Partidos</h1>
          <p className="text-gray-400 flex items-center gap-2 text-sm"><ShieldAlert size={16} className="text-mundialGold" /> Conectado a la API oficial de la FIFA (Simulado).</p>
        </div>

        <button
          onClick={handleApiSync}
          disabled={isSyncing}
          className="bg-gradient-to-r from-mundialGold to-yellow-500 text-mundialBlue hover:scale-105 active:scale-95 disabled:opacity-50 disabled:transform-none px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg w-full sm:w-auto justify-center"
        >
          {isSyncing ? (
            <><Cpu size={20} className="animate-pulse" /> Sincronizando con Servidores...</>
          ) : (
            <><Zap size={20} /> Autocompletar Marcadores por API</>
          )}
        </button>
      </div>

      {/* API Status Banner */}
      <div className="bg-mundialBlue/20 border border-blue-500/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between shadow-inner">
        <div className="flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </div>
          <span className="font-bold text-sm text-gray-300">Conexión de Webhook Oficial Activa</span>
        </div>
        <span className="text-xs text-gray-500 mt-2 sm:mt-0 font-mono">Último pull: Hace 3 min</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Match Card - Needs Synchronization */}
        <motion.div
          animate={isSyncing ? { opacity: 0.5, scale: 0.98 } : { opacity: 1, scale: 1 }}
          className="bg-mundialRed/10 border border-mundialRed/30 rounded-2xl p-6 relative overflow-hidden shadow-xl"
        >
          <div className="absolute top-0 right-0 bg-mundialRed/80 text-white text-xs font-bold px-3 py-1 rounded-bl-lg backdrop-blur-sm">Requiere Sincronización</div>
          <p className="text-gray-300 text-sm mb-4">Partido Finalizado - Pendiente de confirmación</p>

          <div className="flex justify-between items-center mb-6">
            <div className="text-center w-1/3">
              <span className="text-lg sm:text-2xl font-bold block mb-1 truncate">MÉXICO</span>
              <img src="https://flagcdn.com/w80/mx.png" alt="Mexico" className="h-8 sm:h-12 mx-auto rounded-md object-cover shadow-sm" />
            </div>
            <div className="text-center font-bold text-gray-500 text-lg sm:text-xl font-mono px-2">VS</div>
            <div className="text-center w-1/3">
              <span className="text-lg sm:text-2xl font-bold block mb-1 truncate">EE.UU.</span>
              <img src="https://flagcdn.com/w80/us.png" alt="USA" className="h-8 sm:h-12 mx-auto rounded-md object-cover shadow-sm" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 bg-black/40 p-4 rounded-xl border border-white/5">
            <div className="flex-1 text-center w-full">
              <p className="text-xs text-gray-500 font-bold mb-2">Marcador Proyectado vía Streaming</p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center text-xl font-bold bg-white/5 border border-white/10 rounded-lg text-white">2</div>
                <span className="text-gray-600 font-bold">-</span>
                <div className="w-12 h-12 flex items-center justify-center text-xl font-bold bg-white/5 border border-white/10 rounded-lg text-white">1</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Match Card - Fully Automated & Finished */}
        <div className="bg-black/40 border border-white/5 rounded-2xl p-6 opacity-70">
          <div className="absolute top-0 right-0 bg-green-500/20 border-l border-b border-green-500/30 text-green-400 text-xs font-bold px-3 py-1 rounded-bl-lg">Puntuado Automáticamente ✅</div>
          <p className="text-gray-400 text-sm mb-4">Ayer 15:00 PM</p>

          <div className="flex justify-between items-center mb-4">
            <div className="text-center w-1/3">
              <span className="text-lg sm:text-xl font-bold block mb-1 truncate text-gray-300">ARGENTINA</span>
              <img src="https://flagcdn.com/w40/ar.png" alt="Argentina" className="h-6 mx-auto rounded-sm object-cover opacity-80" />
            </div>
            <div className="flex-1 text-center">
              <div className="bg-white/5 rounded-lg px-2 py-1 font-mono text-xl font-bold inline-block border border-white/10">3 - 0</div>
            </div>
            <div className="text-center w-1/3">
              <span className="text-lg sm:text-xl font-bold block mb-1 truncate text-gray-300">FRANCIA</span>
              <img src="https://flagcdn.com/w40/fr.png" alt="France" className="h-6 mx-auto rounded-sm object-cover opacity-80" />
            </div>
          </div>

          <div className="mt-4 flex justify-between items-center border-t border-white/5 pt-3">
            <span className="text-xs text-gray-500"><Globe size={12} className="inline mr-1" /> API-Football FIFA Sync</span>
            <span className="text-xs font-bold text-gray-400">Pts repartidos a 145 usuarios</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminMatches;
