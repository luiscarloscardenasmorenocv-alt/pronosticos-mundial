import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Copy, CheckCircle, ArrowLeft, Star, TrendingUp, RefreshCw, Send, MapPin, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

// --- Subcomponents for Interactions ---

const PLAYERS_DB = [
  "Kylian Mbappé", "Erling Haaland", "Lionel Messi", "Cristiano Ronaldo",
  "Vinícius Júnior", "Jude Bellingham", "Harry Kane", "Kevin De Bruyne",
  "Neymar Jr", "Robert Lewandowski", "Bukayo Saka", "Julian Alvarez"
];

const TEAMS = [
  { name: 'Argentina', code: 'ar' }, { name: 'Brasil', code: 'br' },
  { name: 'Francia', code: 'fr' }, { name: 'España', code: 'es' },
  { name: 'Inglaterra', code: 'gb-eng' }, { name: 'Alemania', code: 'de' },
  { name: 'Portugal', code: 'pt' }, { name: 'Italia', code: 'it' }
];

const ScorerAutocomplete = () => {
  const [val, setVal] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (val.length > 0) {
      const filtered = PLAYERS_DB.filter(p => p.toLowerCase().includes(val.toLowerCase()));
      setSuggestions(filtered);
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  }, [val]);

  const selectPlayer = (p) => {
    setVal(p);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
        <input
          type="text"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder="Empieza a escribir el nombre..."
          className="w-full pl-10 pr-4 py-3 bg-black/50 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-mundialGold focus:ring-1 focus:ring-mundialGold"
        />
      </div>
      {isOpen && suggestions.length > 0 && (
        <ul className="absolute z-20 w-full mt-1 bg-[#0f2a66] border border-white/20 rounded-xl shadow-2xl max-h-40 overflow-y-auto">
          {suggestions.map((s, i) => (
            <li
              key={i}
              onClick={() => selectPlayer(s)}
              className="px-4 py-2 hover:bg-white/10 cursor-pointer text-sm text-white border-b border-white/5 last:border-0"
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const InteractiveTeamGrid = ({ onSelect, selected }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {TEAMS.map(team => (
        <div
          key={team.name}
          onClick={() => onSelect(team.name)}
          className={`cursor-pointer p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${selected === team.name ? 'bg-mundialGold/20 border-mundialGold shadow-[0_0_15px_rgba(212,175,55,0.4)] transform scale-105' : 'bg-black/30 border-white/10 hover:border-white/30 hover:bg-white/5'}`}
        >
          <img src={`https://flagcdn.com/w40/${team.code}.png`} alt={team.name} className="w-8 h-6 object-cover rounded shadow-sm" />
          <span className={`text-xs font-bold text-center ${selected === team.name ? 'text-white' : 'text-gray-400'}`}>{team.name}</span>
        </div>
      ))}
    </div>
  );
};

// --- Main Page Component ---

const CreatePool = () => {
  const [poolName, setPoolName] = useState('');
  const [isCreated, setIsCreated] = useState(false);
  const [inviteCode, setInviteCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [selectedChampion, setSelectedChampion] = useState('Ninguno');
  const navigate = useNavigate();

  const handleCreate = (e) => {
    e.preventDefault();
    if (!poolName) return;

    // Simulate API call to create group
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setInviteCode(code);
    setIsCreated(true);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWhatsApp = () => {
    const text = `¡Únete a la polla "${poolName}" para el Mundial 2026! 🏆%0A%0AIngresa el código en La Polla Mayor:%0A*${inviteCode}*%0A%0A¡Demuestra quién sabe de fútbol! ⚽`;
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto py-4 md:py-8 px-2 md:px-0">
      <Link to="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-white mb-4 md:mb-6 transition-colors w-fit p-2">
        <ArrowLeft size={20} /> <span className="hidden md:inline">Volver al Panel</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden"
      >
        {!isCreated ? (
          <>
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-mundialGold/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-8">
              <div className="p-4 bg-mundialGold/20 rounded-2xl w-full md:w-auto flex justify-center">
                <Trophy size={40} className="text-mundialGold" />
              </div>
              <div className="text-center md:text-left w-full">
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">Crear Nueva Polla</h2>
                <p className="text-gray-400 mt-1 text-sm md:text-base">Invita a tus amigos, familia o compañeros a predecir juntos.</p>
              </div>
            </div>

            <form onSubmit={handleCreate} className="space-y-6 max-w-2xl mx-auto md:mx-0">
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Nombre de la Polla (Grupo)</label>
                <input
                  type="text"
                  value={poolName}
                  onChange={(e) => setPoolName(e.target.value)}
                  className="w-full px-5 py-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-mundialGold text-lg transition-all"
                  placeholder="Ej. Oficina Devs, Familia Pérez..."
                  required
                />
              </div>

              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 space-y-8">
                <h4 className="font-bold text-white text-lg flex items-center gap-2 border-b border-white/10 pb-4"><Star size={20} className="text-mundialGold" /> Apuestas Globales (Opcional)</h4>

                {/* Visual Champion Map Link Selector */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-300 mb-3 block">
                    <MapPin size={16} className="text-blue-400" /> Selecciona tu Favorito a Campeón
                  </label>
                  <InteractiveTeamGrid selected={selectedChampion} onSelect={setSelectedChampion} />
                  <p className="text-xs text-gray-500 mt-2">Dará +10 puntos a quien acierte al final del torneo.</p>
                </div>

                {/* Autocomplete Scorer */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-300 mb-3 block">
                    <TrendingUp size={16} className="text-green-400" /> Predicción de Máximo Goleador
                  </label>
                  <ScorerAutocomplete />
                  <p className="text-xs text-gray-500 mt-2">Dará +5 puntos. Escribe y autocompleta el jugador.</p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input type="checkbox" className="mt-0.5 peer w-5 h-5 rounded border-gray-600 bg-gray-700 text-mundialGold focus:ring-mundialGold" defaultChecked />
                    <div>
                      <span className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors block">Tabla pública (Ranking Global)</span>
                      <span className="text-xs text-gray-500">¿Quieres que este grupo participe en el ranking general entre otras pollas?</span>
                    </div>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 text-xl bg-mundialGold text-mundialBlue hover:bg-yellow-400 font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 flex justify-center items-center gap-2"
              >
                Generar Código y Crear
              </button>
            </form>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col lg:flex-row gap-8"
          >
            {/* Left side success info */}
            <div className="lg:w-1/3 flex flex-col items-center justify-start text-center border-r border-white/10 lg:pr-8 py-4">
              <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)] animate-pulse">
                <CheckCircle size={48} className="text-green-400" />
              </div>

              <h3 className="text-2xl font-black text-white mb-2 leading-tight">¡Polla "{poolName}" Lista!</h3>
              <p className="text-gray-400 mb-6 text-sm">El grupo ya está abierto para recibir predicciones.</p>

              <div className="w-full bg-black/60 border border-mundialGold/30 rounded-2xl p-4 flex items-center justify-between shadow-inner mb-4">
                <span className="font-mono font-black text-3xl tracking-widest text-mundialGold break-all">{inviteCode}</span>
                <button
                  onClick={copyToClipboard}
                  className="ml-2 p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors text-white flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-white/50"
                  title="Copiar código"
                >
                  {copied ? <CheckCircle className="text-green-400" /> : <Copy />}
                </button>
              </div>

              {/* WhatsApp Button */}
              <button
                onClick={shareWhatsApp}
                className="w-full py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-black rounded-xl transition-all shadow-lg flex items-center justify-center gap-3 mb-6 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Send size={20} /> Compartir por WhatsApp
              </button>

              <button
                onClick={() => navigate('/dashboard')}
                className="w-full py-3 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white font-bold rounded-xl transition-colors border border-white/10"
              >
                Volver al Panel General
              </button>
            </div>

            {/* Right side interactive content */}
            <div className="lg:w-2/3 space-y-6">

              {/* Participantes Table */}
              <div className="bg-black/30 border border-white/10 rounded-2xl p-6 overflow-hidden mt-6 lg:mt-0">
                <h4 className="text-lg font-bold mb-4 flex items-center gap-2"><TrendingUp className="text-green-400" size={20} /> Participantes Uniéndose</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[300px]">
                    <thead>
                      <tr className="border-b border-white/10 text-xs text-gray-400 uppercase">
                        <th className="pb-3 font-medium">Jugador</th>
                        <th className="pb-3 font-medium">Estado</th>
                        <th className="pb-3 text-right font-medium">Puntaje</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                        <td className="py-3 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-mundialGold flex items-center justify-center text-mundialBlue font-bold text-sm shadow-md">TU</div>
                          <span className="font-bold text-sm md:text-base text-white">Tú (Creador)</span>
                        </td>
                        <td className="py-3">
                          <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 font-bold rounded">Listo</span>
                        </td>
                        <td className="py-3 text-right font-mono font-bold text-mundialGold">
                          0
                        </td>
                      </tr>
                      {/* Vacio por ahora */}
                      <tr>
                        <td colSpan="3" className="py-8 text-center text-sm text-gray-500">
                          <div className="mx-auto border-2 border-dashed border-white/10 rounded-xl bg-white/5 p-6 w-full max-w-sm">
                            <RefreshCw className="mx-auto mb-3 animate-spin text-gray-400" size={24} />
                            <p className="font-bold text-gray-300">Esperando jugadores...</p>
                            <p className="text-xs mt-1">Comparte tu código por WhatsApp para que tus amigos aparezcan aquí en tiempo real.</p>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default CreatePool;
