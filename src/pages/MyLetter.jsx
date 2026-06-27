import { motion } from 'framer-motion';
import { FiHeart, FiStar, FiFeather } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';

const colorMap = {
  violet: {
    gradient: 'from-violet-500 to-purple-600',
    glow: 'shadow-violet-500/20',
    accent: 'text-violet-300',
    border: 'border-violet-500/20',
    bg: 'bg-violet-500/10',
    ring: 'from-violet-500/30 via-purple-500/10 to-fuchsia-500/20',
  },
  cyan: {
    gradient: 'from-cyan-500 to-blue-600',
    glow: 'shadow-cyan-500/20',
    accent: 'text-cyan-300',
    border: 'border-cyan-500/20',
    bg: 'bg-cyan-500/10',
    ring: 'from-cyan-500/30 via-blue-500/10 to-teal-500/20',
  },
  emerald: {
    gradient: 'from-emerald-500 to-green-600',
    glow: 'shadow-emerald-500/20',
    accent: 'text-emerald-300',
    border: 'border-emerald-500/20',
    bg: 'bg-emerald-500/10',
    ring: 'from-emerald-500/30 via-green-500/10 to-teal-500/20',
  },
  amber: {
    gradient: 'from-amber-500 to-orange-600',
    glow: 'shadow-amber-500/20',
    accent: 'text-amber-300',
    border: 'border-amber-500/20',
    bg: 'bg-amber-500/10',
    ring: 'from-amber-500/30 via-orange-500/10 to-yellow-500/20',
  },
  rose: {
    gradient: 'from-rose-500 to-pink-600',
    glow: 'shadow-rose-500/20',
    accent: 'text-rose-300',
    border: 'border-rose-500/20',
    bg: 'bg-rose-500/10',
    ring: 'from-rose-500/30 via-pink-500/10 to-fuchsia-500/20',
  },
};

const floatingVariants = {
  animate: {
    y: [0, -8, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
};

const MyLetter = () => {
  const { user } = useAuth();

  const theme = colorMap[user?.color] || colorMap.violet;
  const paragraphs = (user?.letter || '').split('\n').filter((p) => p.trim());

  return (
    <div className="flex min-h-[80vh] items-center justify-center py-10 px-4">
      {/* Ambient floating particles */}
      <motion.div
        className="pointer-events-none fixed top-1/4 left-[15%] h-2 w-2 rounded-full bg-violet-400/40"
        animate={{ y: [0, -30, 0], x: [0, 10, 0], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none fixed top-1/3 right-[20%] h-1.5 w-1.5 rounded-full bg-cyan-400/40"
        animate={{ y: [0, -20, 0], x: [0, -15, 0], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="pointer-events-none fixed bottom-1/3 left-[30%] h-1 w-1 rounded-full bg-rose-400/30"
        animate={{ y: [0, -25, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-3xl"
      >
        {/* Outer glow ring */}
        <div className={`absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br ${theme.ring} blur-2xl opacity-50 pointer-events-none`} />

        {/* Card */}
        <div className={`relative rounded-[2rem] border border-white/10 bg-white/8 shadow-2xl ${theme.glow} backdrop-blur-xl overflow-hidden`}>
          {/* Top gradient bar */}
          <div className={`h-1 bg-gradient-to-r ${theme.gradient}`} />

          {/* Inner ambient glows */}
          <div className={`absolute top-0 right-0 w-72 h-72 rounded-full ${theme.bg} blur-[120px] pointer-events-none opacity-60`} />
          <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-white/3 blur-[100px] pointer-events-none" />

          <div className="relative px-6 py-8 sm:px-10 sm:py-12">
            {/* Header section */}
            <div className="flex flex-col items-center text-center mb-10">
              {/* Floating avatar */}
              <motion.div
                variants={floatingVariants}
                animate="animate"
                className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${theme.gradient} shadow-lg ${theme.glow} mb-5`}
              >
                <span className="text-4xl">{user?.emoji || '💜'}</span>
              </motion.div>

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className={`inline-flex items-center gap-2 rounded-full ${theme.border} border ${theme.bg} px-4 py-2 text-sm ${theme.accent} mb-4`}
              >
                <FiFeather className="w-3.5 h-3.5" />
                <span>A letter just for you</span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-2"
              >
                Dear {user?.displayName || 'Friend'},
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className={`text-lg ${theme.accent} font-medium`}
              >
                {user?.role || 'My Dear Friend'}
              </motion.p>

              {/* Decorative divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
                className={`mt-6 h-px w-32 bg-gradient-to-r from-transparent ${theme.accent.replace('text-', 'via-')}/30 to-transparent`}
              />
            </div>

            {/* Letter content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className={`rounded-[1.75rem] border ${theme.border} bg-slate-950/40 p-6 sm:p-8 shadow-inner shadow-black/30`}
            >
              <div className="flex items-start gap-3 mb-6">
                <div className={`mt-1 p-2 rounded-xl ${theme.bg} ${theme.accent}`}>
                  <FiHeart className="w-4 h-4" />
                </div>
                <div>
                  <p className={`text-xs uppercase tracking-[0.35em] ${theme.accent} font-semibold`}>
                    From Dhanush
                  </p>
                  <p className="text-xs text-white/30 mt-0.5">Written with love, for you only</p>
                </div>
              </div>

              <div className="space-y-5">
                {paragraphs.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 + i * 0.1, duration: 0.5 }}
                    className={`text-base sm:text-lg leading-8 ${
                      para.startsWith('—')
                        ? `${theme.accent} font-semibold text-right mt-8`
                        : 'text-slate-300'
                    }`}
                    style={{ fontFamily: para.startsWith('—') ? "'Dancing Script', cursive" : "'Inter', sans-serif" }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>
            </motion.div>

            {/* Footer flourish */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.5 }}
              className="mt-8 flex items-center justify-center gap-2"
            >
              <FiStar className={`w-3.5 h-3.5 ${theme.accent} opacity-50`} />
              <p className="text-xs text-white/25 tracking-wider uppercase">
                Cherish this forever
              </p>
              <FiStar className={`w-3.5 h-3.5 ${theme.accent} opacity-50`} />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MyLetter;
