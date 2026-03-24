import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'https://pronosticos-backend.onrender.com';
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Credenciales inválidas');
      }
      
      // Success
      localStorage.setItem('token', data.token);
      localStorage.setItem('userName', data.name);
      localStorage.setItem('userRole', data.role);
      
      setIsLoggingIn(true);

      // Wait for cinematic animation to finish before navigating
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex text-white relative overflow-hidden"
      style={{
        backgroundImage: 'url(/Fondo_Copa_Login.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent z-0"></div>

      {/* Left-aligned Login Form */}
      <div className="w-full lg:w-1/2 min-h-screen flex items-center justify-center relative z-10 px-6 sm:px-12">
        <AnimatePresence>
          {!isLoggingIn && (
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)", x: -100 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="bg-black/60 backdrop-blur-xl p-8 sm:p-12 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 w-full max-w-lg"
            >
              <div className="text-center mb-10">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                >
                  <h2 className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-mundialGold via-yellow-200 to-yellow-600 mb-2 drop-shadow-lg tracking-tight">
                    La Polla Mayor
                  </h2>
                </motion.div>
                <p className="text-gray-300 font-medium">Inicia sesión y predice la próxima copa</p>
              </div>

              {error && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-200 text-sm p-3 rounded-xl mb-6 text-center">
                  {error}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">Correo Electrónico</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-5 py-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-mundialGold transition-all"
                    placeholder="tu@email.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">Contraseña</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-5 py-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-mundialGold transition-all"
                    placeholder="••••••••"
                    required
                  />
                </div>

                <button
                  id="login-btn"
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 text-lg bg-gradient-to-r from-mundialGreen to-[#006020] text-white font-black rounded-xl shadow-[0_0_20px_rgba(0,133,63,0.4)] hover:shadow-[0_0_40px_rgba(0,133,63,0.8)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isLoading ? 'Comprobando...' : 'Entrar a la Cancha'}
                  {!isLoading && <span className="group-hover:translate-x-1 transition-transform">⚽</span>}
                </button>
              </form>

              <div className="mt-8 flex items-center gap-4">
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent flex-1"></div>
                <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">O entra con</span>
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent flex-1"></div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
                <button className="flex-1 flex items-center justify-center gap-2 p-3 bg-white/5 border border-white/20 hover:bg-white/10 rounded-xl transition font-medium">
                  <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" /> Google
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 p-3 bg-[#1877F2]/80 hover:bg-[#1877F2] border border-[#1877F2] rounded-xl transition font-medium">
                  <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg> Facebook
                </button>
              </div>

              <p className="mt-8 text-center text-gray-400">
                ¿Aún no estás en la Polla? <Link to="/register" className="text-mundialGold font-bold hover:text-yellow-400 hover:underline">Regístrate</Link>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cinematic Transition Animation */}
      <AnimatePresence>
        {isLoggingIn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none overflow-hidden"
          >
            {/* Flash Effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.5, times: [0, 0.2, 0.8, 1] }}
              className="absolute inset-0 bg-white"
            />

            {/* 3D Golden Logo Swoosh */}
            <motion.div
              initial={{ scale: 0.5, rotateX: 90, opacity: 0, z: -500 }}
              animate={{ scale: [0.5, 1.2, 10], rotateX: [90, 0, 0], opacity: [0, 1, 1], z: [0, 0, 500] }}
              transition={{ duration: 1.3, ease: "easeIn" }}
              className="relative z-10 flex flex-col items-center justify-center shadow-2xl"
            >
              <h1 className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 via-mundialGold to-yellow-700 drop-shadow-[0_10px_30px_rgba(212,175,55,0.8)] filter">
                MUNDIAL 2026
              </h1>
              <div className="w-full h-2 bg-gradient-to-r from-transparent via-mundialGold to-transparent mt-4 blur-sm rounded-full" />
            </motion.div>

            {/* Stadium Lights Rays sweeping across */}
            <motion.div
              initial={{ rotate: -45, x: '-100%', y: '-100%' }}
              animate={{ rotate: -45, x: '200%', y: '200%' }}
              transition={{ duration: 1 }}
              className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-transparent w-[300%] h-[50%]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Login;
