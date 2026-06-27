import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ show = true }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0a0a1a]/80 backdrop-blur-xl"
        >
          {/* Ambient glow background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[120px]" />
            <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full bg-cyan-500/8 blur-[100px]" />
          </div>

          {/* Center content */}
          <div className="relative flex flex-col items-center gap-8">
            {/* Spinner ring */}
            <div className="relative w-24 h-24">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-500 via-cyan-400 to-rose-500 opacity-20 blur-md animate-spin-slow" />

              {/* Spinning ring */}
              <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-violet-500 border-r-cyan-400 animate-spin" />

              {/* Second spinning ring (counter) */}
              <div
                className="absolute inset-2 rounded-full border-[2px] border-transparent border-b-rose-400 border-l-violet-400"
                style={{ animation: 'spin 1.5s linear infinite reverse' }}
              />

              {/* Center pulsing icon */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="text-3xl">💜</div>
              </motion.div>
            </div>

            {/* Loading text with shimmer */}
            <div className="relative overflow-hidden">
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="gradient-text text-xl font-semibold tracking-widest uppercase"
              >
                Loading...
              </motion.p>

              {/* Shimmer overlay */}
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  repeatDelay: 0.5,
                }}
                className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
              />
            </div>

            {/* Subtle dots animation */}
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -8, 0],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: 'easeInOut',
                  }}
                  className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400"
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
