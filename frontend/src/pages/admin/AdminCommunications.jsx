import React, { useState } from 'react';
import { Send, Clock, Mail, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminCommunications = () => {
  const [target, setTarget] = useState('all');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Centro de Comunicaciones</h1>
        <div className="flex gap-2">
          <span className="flex items-center gap-2 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-bold border border-green-500/30">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            Cron Job Activo
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Enviar Mensaje Manual */}
        <div className="lg:col-span-2 bg-black/40 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Send className="text-mundialGold" /> Enviar Alerta Customizada</h2>

          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Destinatarios</label>
                <select
                  value={target}
                  onChange={e => setTarget(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-mundialGold"
                >
                  <option value="all" className="bg-black">Todos los usuarios (1,245)</option>
                  <option value="missing" className="bg-black">Sin pronóstico para el partido actúal</option>
                  <option value="admins" className="bg-black">Solo Administradores</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Tipo de Aviso</label>
                <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-mundialGold">
                  <option value="email" className="bg-black">Correo Electrónico (Email)</option>
                  <option value="push" className="bg-black">Notificación Push (App)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Asunto / Título</label>
              <input
                type="text"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                placeholder="Ej. ¡Última oportunidad para pronosticar la final!"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-mundialGold"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Mensaje</label>
              <textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows={5}
                placeholder="Escribe el mensaje aquí..."
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-mundialGold resize-none"
              ></textarea>
            </div>

            <button type="button" className="w-full py-4 bg-mundialGold text-mundialBlue hover:bg-yellow-400 font-bold rounded-xl shadow-lg transition-transform hover:scale-[1.01]">
              Enviar Mensaje Ahora
            </button>
          </form>
        </div>

        {/* Status Automatizado */}
        <div className="space-y-6">
          <div className="bg-gradient-to-b from-mundialBlue to-black border border-white/10 rounded-3xl p-6 shadow-xl">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Clock /> Recordatorios Auto</h3>
            <p className="text-sm text-gray-400 mb-6">El sistema envía automáticamente correos 6 horas antes de cada partido a quienes falten por pronosticar.</p>

            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-gray-400">PRÓXIMA EJECUCIÓN</span>
                  <span className="text-xs bg-mundialGold/20 text-mundialGold px-2 py-1 rounded">En 14 min</span>
                </div>
                <p className="text-sm font-bold">Brasil vs Suiza</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-4 opacity-50">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-gray-400">ÚLTIMA EJECUCIÓN</span>
                  <span className="text-xs text-gray-500">Hace 2 horas</span>
                </div>
                <p className="text-sm">Se enviaron 452 correos</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminCommunications;
