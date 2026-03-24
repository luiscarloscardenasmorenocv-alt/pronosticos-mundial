import React, { useState } from 'react';
import { Trophy, Users, CalendarDays, Activity, Info, X, TrendingUp, Newspaper, MessageCircleWarning, History, Cpu, ArrowRight, ShieldCheck, Zap, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

// --- Subcomponents for Cleanliness ---

const PredictionModal = ({ isOpen, onClose, match }) => {
  if (!isOpen || !match) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#050B14] border border-white/20 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
            <h3 className="text-xl font-bold flex items-center gap-2 text-white">
              <Trophy className="text-mundialGold" size={20} /> Pronosticar Marcador
            </h3>
            <button onClick={onClose} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white">
              <X size={20} />
            </button>
          </div>

          <div className="p-4 sm:p-6 overflow-y-auto space-y-8 flex-1">
            {/* Form Section */}
            <div className="bg-black/40 border border-white/5 p-6 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-mundialGold to-transparent"></div>
              <div className="flex justify-between items-center mb-6">
                <div className="text-center w-1/3">
                  <span className="text-xl sm:text-2xl font-bold block mb-2">{match.home}</span>
                  <img src={match.homeFlag} alt={match.home} className="h-10 sm:h-12 mx-auto rounded-md shadow-lg" />
                </div>
                <div className="text-center flex-1">
                  <div className="text-xs text-gray-400 mb-2 font-bold">{match.time}</div>
                  <div className="flex items-center justify-center gap-2 sm:gap-4">
                    <input type="number" min="0" defaultValue={match.predicted ? match.homeScore : ''} className="w-14 h-14 sm:w-20 sm:h-20 text-center text-3xl font-bold bg-white/10 rounded-xl text-white border-2 border-transparent focus:border-mundialGold focus:outline-none transition-colors" />
                    <span className="text-gray-500 font-bold text-2xl">-</span>
                    <input type="number" min="0" defaultValue={match.predicted ? match.awayScore : ''} className="w-14 h-14 sm:w-20 sm:h-20 text-center text-3xl font-bold bg-white/10 rounded-xl text-white border-2 border-transparent focus:border-mundialGold focus:outline-none transition-colors" />
                  </div>
                </div>
                <div className="text-center w-1/3">
                  <span className="text-xl sm:text-2xl font-bold block mb-2">{match.away}</span>
                  <img src={match.awayFlag} alt={match.away} className="h-10 sm:h-12 mx-auto rounded-md shadow-lg" />
                </div>
              </div>
              <button
                onClick={(e) => { e.preventDefault(); onClose(); }}
                className="w-full py-4 text-lg bg-gradient-to-r from-mundialGold to-yellow-500 text-mundialBlue hover:from-yellow-400 hover:to-yellow-300 font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-300"
              >
                Guardar Pronóstico Segúro
              </button>
            </div>

            {/* Stats Section / Last 5 Results */}
            <div className="space-y-4">
              <h4 className="font-bold flex items-center gap-2 text-white"><History size={18} className="text-blue-400" /> Historial Reciente (Últimos 5 partidos)</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Home Team Stats */}
                <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                  <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                    <span className="font-bold text-sm text-gray-300">{match.home}</span>
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded font-mono font-bold tracking-widest">G-E-G-G-P</span>
                  </div>
                  <ul className="space-y-2 text-xs text-gray-400">
                    <li className="flex justify-between items-center bg-black/20 p-2 rounded"><span className="w-20">{match.home}</span> <span className="font-bold text-white px-2">2 - 0</span> <span className="w-20 text-right truncate">Polonia</span></li>
                    <li className="flex justify-between items-center bg-black/20 p-2 rounded"><span className="w-20">{match.home}</span> <span className="font-bold text-gray-400 px-2">1 - 1</span> <span className="w-20 text-right truncate">Islandia</span></li>
                  </ul>
                </div>

                {/* Away Team Stats */}
                <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                  <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                    <span className="font-bold text-sm text-gray-300">{match.away}</span>
                    <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded font-mono font-bold tracking-widest">P-P-E-G-E</span>
                  </div>
                  <ul className="space-y-2 text-xs text-gray-400">
                    <li className="flex justify-between items-center bg-black/20 p-2 rounded"><span className="w-20">{match.away}</span> <span className="font-bold text-red-400 px-2">0 - 2</span> <span className="w-20 text-right truncate">Alemania</span></li>
                    <li className="flex justify-between items-center bg-black/20 p-2 rounded"><span className="w-20">{match.away}</span> <span className="font-bold text-red-400 px-2">1 - 3</span> <span className="w-20 text-right truncate">Uruguay</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// --- Main Dashboard Component ---

const Dashboard = () => {
  const userName = localStorage.getItem('userName') || 'Jugador Estrella';
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [joinCode, setJoinCode] = useState('');

  const openPrediction = (matchDetails) => {
    setSelectedMatch(matchDetails);
    setIsModalOpen(true);
  };

  const matches = [
    { id: 1, home: 'CANADÁ', away: 'BRASIL', homeFlag: 'https://flagcdn.com/w40/ca.png', awayFlag: 'https://flagcdn.com/w40/br.png', time: 'MAÑANA 10:00', status: 'pending', predicted: false },
    { id: 2, home: 'ESPAÑA', away: 'ITALIA', homeFlag: 'https://flagcdn.com/w40/es.png', awayFlag: 'https://flagcdn.com/w40/it.png', time: 'HOY 17:30', status: 'pending', predicted: true, homeScore: 1, awayScore: 1 },
  ];

  const lockedMatches = [
    { id: 3, home: 'MÉXICO', away: 'EE.UU.', homeFlag: 'https://flagcdn.com/w40/mx.png', awayFlag: 'https://flagcdn.com/w40/us.png', time: 'HOY 14:00', status: 'active', myPrediction: '2 - 1', actual: '1 - 0' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 pb-12 overflow-x-hidden">

      {/* Top Navigation / Greeting */}
      <div className="flex justify-end items-center mb-2 sm:mb-4">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/10 backdrop-blur-md px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-white/20 shadow-lg flex items-center gap-2 sm:gap-3 max-w-full"
        >
          <span className="text-gray-300 text-sm sm:text-base truncate hidden sm:inline">¡Bienvenido a la cancha,</span>
          <span className="text-mundialGold font-bold text-sm sm:text-base truncate">{userName}!</span>
          <div className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-full bg-mundialGreen flex items-center justify-center font-bold text-sm shadow-inner">
            {userName.charAt(0)}
          </div>
        </motion.div>
      </div>

      {/* Hero Header & Actions Area */}
      <section className="bg-gradient-to-br from-mundialBlue via-[#0f2a66] to-black rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/10 shadow-[0_15px_50px_rgba(0,0,0,0.5)] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none hidden md:block">
          <Trophy size={300} className="transform translate-x-10 -translate-y-20 rotate-12" />
        </div>

        <div className="relative z-10 w-full lg:w-1/2 text-center lg:text-left">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 flex flex-col">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Juega y Gana.</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-mundialGold to-yellow-600 drop-shadow-lg">La Polla Mayor</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">Únete a la fiebre del Mundial. Demuestra quién sabe más, compite en pollas cerradas con tus amigos y domina el ranking.</p>

          <Link to="/dashboard/create-pool">
            <button className="w-full sm:w-auto bg-gradient-to-r from-mundialGold to-yellow-500 text-mundialBlue font-black px-6 sm:px-10 py-4 text-base sm:text-xl rounded-xl hover:from-yellow-400 hover:to-yellow-300 hover:-translate-y-1 active:scale-[0.98] transition-all shadow-[0_10px_30px_rgba(212,175,55,0.4)] flex items-center justify-center gap-3">
              <Trophy size={24} /> Crear Polla Nueva
            </button>
          </Link>
        </div>

        {/* Join Pool Section inside Hero */}
        <div className="relative z-10 w-full lg:w-1/3 bg-black/40 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-white/20 shadow-[-10px_10px_30px_rgba(0,0,0,0.5)]">
          <h3 className="text-xl font-bold mb-2 flex items-center gap-2 text-white">
            <Users size={20} className="text-blue-400" /> ¿Ya tienes invitación?
          </h3>
          <p className="text-sm text-gray-400 mb-6">Ingresa el código que te enviaron por WhatsApp o correo para unirte al instante.</p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              placeholder="Ej: ZX99L"
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white font-mono text-center tracking-widest font-bold placeholder-gray-500 focus:outline-none focus:border-blue-400 transition-colors uppercase"
            />
            <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-3 rounded-xl transition-colors shrink-0">
              Unirse
            </button>
          </div>
        </div>
      </section>

      {/* Enhanced Rules Banner Carousel / Grid */}
      <h3 className="text-2xl sm:text-3xl font-black flex items-center gap-3 mt-10 mb-2 border-b border-white/10 pb-4">
        <ShieldCheck size={28} className="text-mundialGreen" /> Reglas Oficiales del Torneo
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        <motion.div whileHover={{ y: -5 }} className="bg-gradient-to-b from-black/60 to-black/40 backdrop-blur-md rounded-2xl p-6 border-t-4 border-mundialGold shadow-lg relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 opacity-5 group-hover:opacity-10 transition-opacity"><Zap size={80} /></div>
          <span className="text-3xl mb-3 block">⚽</span>
          <h4 className="font-black text-lg text-white mb-2">Marcador Exacto</h4>
          <p className="text-2xl font-black text-mundialGold mb-1">3 Puntos</p>
          <p className="text-sm text-gray-400">Si pronosticas 2-1 y el partido termina 2-1, te llevas el bote máximo. Máxima precisión, mayor recompensa.</p>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-gradient-to-b from-black/60 to-black/40 backdrop-blur-md rounded-2xl p-6 border-t-4 border-green-400 shadow-lg relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 opacity-5 group-hover:opacity-10 transition-opacity"><Activity size={80} /></div>
          <span className="text-3xl mb-3 block">✅</span>
          <h4 className="font-black text-lg text-white mb-2">Tendencia Ganadora</h4>
          <p className="text-2xl font-black text-green-400 mb-1">1 Punto</p>
          <p className="text-sm text-gray-400">Fallaste el marcador, pero acertaste quién ganaba (o el empate). Recibes punto de consolación.</p>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-gradient-to-b from-black/60 to-black/40 backdrop-blur-md rounded-2xl p-6 border-t-4 border-blue-400 shadow-lg relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 opacity-5 group-hover:opacity-10 transition-opacity"><Trophy size={80} /></div>
          <span className="text-3xl mb-3 block">🏆</span>
          <h4 className="font-black text-lg text-white mb-2">Apuestas Globales</h4>
          <p className="text-2xl font-black text-blue-400 mb-1">10 / 5 Puntos</p>
          <p className="text-sm text-gray-400">Acertar al País Campeón antes del torneo da 10 pts. Acertar al Máximo Goleador da 5 pts extras al final.</p>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="bg-gradient-to-b from-red-900/60 to-black/40 backdrop-blur-md rounded-2xl p-6 border-t-4 border-mundialRed shadow-[0_0_20px_rgba(228,0,43,0.15)] relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 opacity-10 group-hover:opacity-20 transition-opacity"><AlertTriangle size={80} className="text-red-500" /></div>
          <span className="text-3xl mb-3 block animate-pulse">⚠️</span>
          <h4 className="font-black text-lg text-white mb-2">Cierre Estricto</h4>
          <p className="text-2xl font-black text-mundialRed mb-1">Cero Tolerancia</p>
          <p className="text-sm text-gray-300 font-medium">Los pronósticos de CUALQUIER partido **cierran exactamente 10 minutos antes** del pitazo inicial. ¡No te quedes por fuera!</p>
        </motion.div>
      </div>

      <div className="w-full h-px bg-white/10 my-8"></div>

      {/* Main Content Layout (Matches | Leaderboards | News) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

        {/* Left Column: Matches */}
        <div className="lg:col-span-2 space-y-6 sm:space-y-8">

          {/* Active / Locked Matches */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-2"><CalendarDays className="text-mundialRed" /> Partidos En Vivo / Cerrados</h3>
            <div className="bg-black/30 backdrop-blur-md rounded-2xl border border-white/10 p-2 sm:p-4 space-y-3">
              {lockedMatches.map(match => (
                <div key={match.id} className="bg-gradient-to-r from-black/80 to-black/60 border border-white/5 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center justify-between w-full sm:w-auto flex-1 order-1 sm:order-none">
                    <div className="text-center w-1/3">
                      <span className="text-sm sm:text-xl font-bold block mb-1 truncate text-gray-300">{match.home}</span>
                      <img src={match.homeFlag} alt={match.home} className="h-6 sm:h-8 mx-auto rounded-sm object-cover opacity-80" />
                    </div>

                    <div className="flex-1 text-center px-2 sm:px-4 flex flex-col items-center">
                      <div className="text-xs text-red-400 font-bold mb-1 flex items-center gap-1 animate-pulse"><div className="w-2 h-2 rounded-full bg-red-500"></div> EN JUEGO</div>
                      <div className="bg-white/10 rounded-lg px-2 sm:px-4 py-1 sm:py-2 font-mono text-lg sm:text-2xl font-bold text-gray-300">
                        {match.actual}
                      </div>
                      <div className="text-[10px] sm:text-xs text-mundialGold mt-2 border border-mundialGold/30 px-2 py-1 rounded bg-mundialGold/10">Tu Pick: {match.myPrediction}</div>
                    </div>

                    <div className="text-center w-1/3">
                      <span className="text-sm sm:text-xl font-bold block mb-1 truncate text-gray-300">{match.away}</span>
                      <img src={match.awayFlag} alt={match.away} className="h-6 sm:h-8 mx-auto rounded-sm object-cover opacity-80" />
                    </div>
                  </div>

                  {/* View Opponents Predictions Button */}
                  <div className="w-full sm:w-auto order-2 sm:order-none border-t border-white/10 sm:border-0 pt-3 sm:pt-0 mt-2 sm:mt-0 flex justify-center">
                    <button className="text-xs sm:text-sm bg-white/5 hover:bg-white/10 text-white border border-white/20 rounded-lg px-4 py-3 transition-colors flex items-center gap-2 font-bold w-full sm:w-auto justify-center">
                      <Users size={16} /> Chequear a los demás
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Matches */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-2"><CalendarDays className="text-mundialGold" /> Próximos Partidos (Abiertos)</h3>
            <div className="bg-black/30 backdrop-blur-md rounded-2xl border border-white/10 p-2 sm:p-4 space-y-3">
              {matches.map(match => (
                <div key={match.id} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between hover:bg-white/10 transition-colors gap-4">
                  <div className="flex items-center justify-between w-full sm:w-auto flex-1">
                    <div className="text-center w-1/3">
                      <span className="text-sm sm:text-xl font-bold block mb-1 truncate">{match.home}</span>
                      <img src={match.homeFlag} alt={match.home} className="h-6 sm:h-8 mx-auto rounded-sm object-cover" />
                    </div>

                    <div className="flex-1 text-center px-2 sm:px-4">
                      <div className="text-xs text-gray-400 font-bold mb-2">{match.time}</div>
                      {match.predicted ? (
                        <div className="bg-mundialGold/20 border border-mundialGold/40 text-mundialGold rounded-lg px-2 sm:px-4 py-1 sm:py-2 font-mono text-lg sm:text-2xl font-bold mx-auto w-max shadow-inner inline-block">
                          {match.homeScore} - {match.awayScore}
                        </div>
                      ) : (
                        <div className="text-xs font-medium text-gray-500 bg-black/50 py-2 rounded-lg border border-white/5 px-2">Sin Pronóstico</div>
                      )}
                    </div>

                    <div className="text-center w-1/3">
                      <span className="text-sm sm:text-xl font-bold block mb-1 truncate">{match.away}</span>
                      <img src={match.awayFlag} alt={match.away} className="h-6 sm:h-8 mx-auto rounded-sm object-cover" />
                    </div>
                  </div>

                  <div className="w-full sm:w-auto mt-2 sm:mt-0 pt-2 sm:pt-0 border-t border-white/10 sm:border-0 flex justify-center">
                    <button
                      onClick={() => openPrediction(match)}
                      className="w-full sm:w-auto bg-mundialGold hover:bg-yellow-400 text-mundialBlue font-bold rounded-lg px-6 py-2 sm:py-3 text-sm transition-transform hover:scale-105 active:scale-95 shadow-md flex items-center justify-center gap-2"
                    >
                      {match.predicted ? 'Editar Pick' : 'Pronosticar'} <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: News & Leaderboards */}
        <div className="space-y-6 sm:space-y-8 flex flex-col-reverse lg:flex-col">

          {/* Group News Feed (Jocoso / API) */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-2"><Newspaper className="text-blue-400" /> Chismes de Tu Polla</h3>
            <div className="bg-gradient-to-b from-[#0f2a66]/80 to-black/40 backdrop-blur-md rounded-2xl border border-white/10 p-4 sm:p-5 relative overflow-hidden">
              <div className="space-y-4 relative z-10">

                {/* News Items */}
                <div className="flex gap-3 items-start bg-black/40 p-3 rounded-xl border border-white/5">
                  <div className="p-2 bg-yellow-500/20 text-yellow-400 rounded-full shrink-0"><TrendingUp size={16} /></div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-0.5">¡Andrés está on-fire! 🔥</h4>
                    <p className="text-xs text-gray-300 leading-snug">Andrés G. lleva 3 plenos exactos seguidos. ¿Usará inteligencia artificial o le reza a los dioses del fútbol? Hay que investigarlo.</p>
                    <span className="text-[10px] text-gray-500 mt-1 block">Hace 2 horas</span>
                  </div>
                </div>

                <div className="flex gap-3 items-start bg-black/40 p-3 rounded-xl border border-white/5">
                  <div className="p-2 bg-red-500/20 text-red-400 rounded-full shrink-0"><MessageCircleWarning size={16} /></div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-0.5">La caída de Carlos 📉</h4>
                    <p className="text-xs text-gray-300 leading-snug">Carlos Díaz acaba de pronosticar que Polonia le gana a Brasil 7-1. Ha bajado al puesto #12. Un minuto de silencio.</p>
                    <span className="text-[10px] text-gray-500 mt-1 block">Ayer 15:30</span>
                  </div>
                </div>

              </div>

              <div className="absolute bottom-0 right-0 p-2 opacity-30">
                <span className="text-[10px] font-mono flex items-center gap-1"><Cpu size={10} /> Data Automática</span>
              </div>
            </div>
          </div>

          {/* Leaderboards */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-2"><Trophy className="text-mundialGold" /> Ranking Actúal</h3>
            <div className="bg-black/30 backdrop-blur-md rounded-2xl border border-white/10 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4 sm:mb-6 pb-4 border-b border-white/10">
                <div>
                  <h4 className="font-bold text-base sm:text-lg text-white">Oficina Devs</h4>
                  <p className="text-xs sm:text-sm text-gray-400">12 miembros activos</p>
                </div>
                <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded shadow-inner">2DO LUGAR</span>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {[
                  { name: "Andrés G.", pts: 145 },
                  { name: "Tú", pts: 125 },
                  { name: "María P.", pts: 110 },
                ].map((member, i) => (
                  <div key={i} className={`flex justify-between items-center group p-2 rounded-lg ${i === 1 && 'bg-white/5 border border-white/10'}`}>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className={`font-black text-sm w-4 text-center ${i === 0 ? 'text-yellow-400' : i === 1 ? 'text-gray-300' : 'text-amber-600'}`}>{i + 1}</div>
                      <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold shadow-inner ${i === 0 ? 'bg-yellow-400 text-yellow-900' : 'bg-gradient-to-tr from-mundialBlue to-mundialGold text-white'}`}>
                        {member.name.charAt(0)}
                      </div>
                      <span className={`text-sm sm:text-base ${i === 1 ? "text-mundialGold font-bold" : "text-gray-300 font-medium"} truncate max-w-[100px] sm:max-w-[120px]`}>{member.name}</span>
                    </div>
                    <span className="font-mono font-bold text-xs sm:text-sm bg-black/40 border border-white/5 px-2 py-1 rounded">{member.pts} pts</span>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 sm:mt-6 py-2 border border-white/10 text-gray-400 hover:text-white rounded-lg text-xs sm:text-sm transition-colors hover:bg-white/5 hover:border-white/30">
                Ver Ranking Completo
              </button>
            </div>
          </div>

        </div>
      </div>

      <PredictionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} match={selectedMatch} />

    </div>
  );
};

export default Dashboard;
