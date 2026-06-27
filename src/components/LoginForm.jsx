import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { FiEye, FiEyeOff, FiLock, FiLogIn, FiUser } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const cardVariants = {
  hidden: { scale: 0.85, opacity: 0, y: 40 },
  visible: {
    scale: 1,
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const inputContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.35 },
  },
};

const inputVariants = {
  hidden: { x: -30, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const shakeVariants = {
  shake: {
    x: [0, -12, 12, -8, 8, -4, 4, 0],
    transition: { duration: 0.5 },
  },
  idle: { x: 0 },
};

const LoginForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const usernameRef = useRef(null);
  const passwordRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields');
      setShakeKey((k) => k + 1);
      return;
    }

    setIsLoading(true);

    try {
      const result = await login(username.trim(), password);
      if (result?.success !== false) {
        navigate('/dashboard');
      } else {
        setError(result?.message || 'Invalid credentials');
        setShakeKey((k) => k + 1);
      }
    } catch (err) {
      setError(err?.message || 'Login failed. Please try again.');
      setShakeKey((k) => k + 1);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="relative w-full max-w-md mx-auto"
    >
      {/* ─── Ambient glow behind card ─── */}
      <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-violet-600/20 via-cyan-500/10 to-rose-500/15 blur-2xl opacity-60 pointer-events-none" />

      {/* ─── Animated border wrapper ─── */}
      <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-violet-500/30 via-white/10 to-cyan-500/30">
        {/* ─── Glass Card ─── */}
        <div className="relative rounded-3xl bg-white/5 dark:bg-[#0e0e24]/60 backdrop-blur-2xl border border-white/10 overflow-hidden">
          {/* Inner ambient glow */}
          <div className="absolute top-0 right-0 w-60 h-60 rounded-full bg-violet-600/10 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-cyan-500/8 blur-[80px] pointer-events-none" />

          <div className="relative px-8 py-10 sm:px-10 sm:py-12">
            {/* ─── Header ─── */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-white/10 mb-4"
              >
                <span className="text-3xl">💜</span>
              </motion.div>
              <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-violet-400 via-cyan-400 to-rose-400 bg-clip-text text-transparent mb-2">
                Welcome Back
              </h1>
              <p className="text-sm text-white/50">
                Use one of the demo accounts to continue
              </p>
            </div>

            {/* ─── Error Message ─── */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  key={shakeKey}
                  variants={shakeVariants}
                  animate="shake"
                  className="mb-6 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm text-center"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* ─── Form ─── */}
            <form onSubmit={handleSubmit}>
              <motion.div
                variants={inputContainerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-5"
              >
                {/* Username Input */}
                <motion.div variants={inputVariants} className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-violet-400 transition-colors duration-300">
                    <FiUser className="w-4 h-4" />
                  </div>
                  <input
                    ref={usernameRef}
                    type="text"
                    id="login-username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder=" "
                    autoComplete="username"
                    className="peer w-full pl-11 pr-4 pt-5 pb-2 rounded-xl bg-white/5 border border-white/10 focus:border-violet-500 focus:bg-white/8 text-white text-sm outline-none transition-all duration-300 placeholder-transparent"
                  />
                  <label
                    htmlFor="login-username"
                    className="absolute left-11 top-1/2 -translate-y-1/2 text-sm text-white/40 pointer-events-none transition-all duration-300 peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-violet-400 peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-violet-400/70"
                  >
                    Username
                  </label>
                  {/* Neon glow line */}
                  <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-violet-500/0 to-transparent group-focus-within:via-violet-500/60 transition-all duration-500" />
                </motion.div>

                {/* Password Input */}
                <motion.div variants={inputVariants} className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-violet-400 transition-colors duration-300">
                    <FiLock className="w-4 h-4" />
                  </div>
                  <input
                    ref={passwordRef}
                    type={showPassword ? 'text' : 'password'}
                    id="login-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder=" "
                    autoComplete="current-password"
                    className="peer w-full pl-11 pr-12 pt-5 pb-2 rounded-xl bg-white/5 border border-white/10 focus:border-violet-500 focus:bg-white/8 text-white text-sm outline-none transition-all duration-300 placeholder-transparent"
                  />
                  <label
                    htmlFor="login-password"
                    className="absolute left-11 top-1/2 -translate-y-1/2 text-sm text-white/40 pointer-events-none transition-all duration-300 peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-violet-400 peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-violet-400/70"
                  >
                    Password
                  </label>

                  {/* Toggle password visibility */}
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors duration-300 cursor-pointer"
                    tabIndex={-1}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <FiEyeOff className="w-4 h-4" />
                    ) : (
                      <FiEye className="w-4 h-4" />
                    )}
                  </button>

                  {/* Neon glow line */}
                  <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-violet-500/0 to-transparent group-focus-within:via-violet-500/60 transition-all duration-500" />
                </motion.div>

                {/* ─── Submit Button ─── */}
                <motion.div variants={inputVariants}>
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(139, 92, 246, 0.35)' }}
                    whileTap={{ scale: 0.98 }}
                    className="relative w-full py-3.5 rounded-xl font-semibold text-white text-sm overflow-hidden transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer group"
                  >
                    {/* Button gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-violet-500 to-cyan-500 group-hover:from-violet-500 group-hover:via-violet-400 group-hover:to-cyan-400 transition-all duration-500" />

                    {/* Shimmer effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    </div>

                    {/* Button content */}
                    <span className="relative flex items-center justify-center gap-2">
                      {isLoading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                          />
                          <span>Signing in...</span>
                        </>
                      ) : (
                        <>
                          <FiLogIn className="w-4 h-4" />
                          <span>Sign In</span>
                        </>
                      )}
                    </span>
                  </motion.button>
                </motion.div>
              </motion.div>
            </form>

            {/* ─── Demo Credentials ─── */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="mt-8 pt-6 border-t border-white/5"
            >
              <div className="text-center">
                <p className="text-xs text-white/30 mb-2 uppercase tracking-wider font-medium">
                  Demo Credentials
                </p>
                <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/3 border border-white/5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-white/30">Tip:</span>
                    <code className="text-xs text-violet-400 font-mono font-semibold">Any login works</code>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LoginForm;
