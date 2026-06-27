import { motion } from 'framer-motion';
import { FiHeart, FiMail, FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const colorMap = {
  violet: { gradient: 'from-violet-500 to-purple-600', glow: 'shadow-violet-500/20', accent: 'text-violet-300', bg: 'bg-violet-500/10', border: 'border-violet-500/20' },
  cyan: { gradient: 'from-cyan-500 to-blue-600', glow: 'shadow-cyan-500/20', accent: 'text-cyan-300', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' },
  emerald: { gradient: 'from-emerald-500 to-green-600', glow: 'shadow-emerald-500/20', accent: 'text-emerald-300', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  amber: { gradient: 'from-amber-500 to-orange-600', glow: 'shadow-amber-500/20', accent: 'text-amber-300', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
  rose: { gradient: 'from-rose-500 to-pink-600', glow: 'shadow-rose-500/20', accent: 'text-rose-300', bg: 'bg-rose-500/10', border: 'border-rose-500/20' },
};

const Dashboard = () => {
  const { user } = useAuth();
  const theme = colorMap[user?.color] || colorMap.violet;

  return (
    <div className="flex min-h-[75vh] items-center justify-center py-8 sm:py-10">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/8 p-8 sm:p-10 shadow-2xl ${theme.glow} backdrop-blur-xl relative overflow-hidden`}
      >
        {/* Top gradient bar */}
        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${theme.gradient}`} />

        {/* Ambient glow */}
        <div className={`absolute top-0 right-0 w-64 h-64 rounded-full ${theme.bg} blur-[100px] pointer-events-none opacity-50`} />

        <div className="relative">
          {/* Avatar & welcome */}
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className={`flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${theme.gradient} shadow-lg ${theme.glow}`}
            >
              <span className="text-3xl">{user?.emoji || '💜'}</span>
            </motion.div>
            <div>
              <p className={`text-sm uppercase tracking-[0.3em] ${theme.accent} font-semibold`}>
                Welcome back
              </p>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                {user?.displayName || 'Friend'} {user?.avatar || '💜'}
              </h1>
            </div>
          </div>

          {/* Role badge */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className={`inline-flex items-center gap-2 rounded-full ${theme.border} border ${theme.bg} px-4 py-2 text-sm ${theme.accent} mb-6`}
          >
            <FiStar className="w-3.5 h-3.5" />
            <span>{user?.role || 'My Dear Friend'}</span>
          </motion.div>

          {/* Message */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-lg text-slate-300 leading-relaxed mb-8"
          >
            Hey {user?.displayName?.split(' ')[0] || 'friend'}! I've written something special just for you.
            It's a personal letter that holds all my thoughts and feelings about our friendship.
            Click below to read it. 💌
          </motion.p>

          {/* CTA — Read My Letter */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Link to="/my-letter">
              <motion.div
                whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(139,92,246,0.25)' }}
                whileTap={{ scale: 0.98 }}
                className={`group relative rounded-2xl border ${theme.border} bg-slate-950/40 p-6 cursor-pointer transition-all duration-300 hover:bg-slate-950/60 overflow-hidden`}
              >
                {/* Shimmer */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                </div>

                <div className="relative flex items-center gap-4">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${theme.bg} ${theme.accent}`}>
                    <FiMail className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white group-hover:text-white/90 transition-colors">
                      Read Your Personal Letter
                    </h3>
                    <p className="text-sm text-slate-400 mt-0.5">
                      A heartfelt message written just for you by Dhanush
                    </p>
                  </div>
                  <div className={`${theme.accent} text-2xl group-hover:translate-x-1 transition-transform duration-300`}>
                    →
                  </div>
                </div>

                <div className="relative mt-4 flex items-center gap-2">
                  <FiHeart className={`w-3.5 h-3.5 ${theme.accent} opacity-60`} />
                  <span className="text-xs text-white/25 uppercase tracking-wider">Private & personal</span>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default Dashboard;
