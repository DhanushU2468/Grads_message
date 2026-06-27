import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';
import { getFriendContent } from '../data/friends';

const Memories = () => {
  const profile = getFriendContent();

  return (
    <div className="space-y-8 py-8 sm:py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-dark rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Memories</p>
        <h1 className="mt-3 text-3xl font-black text-white sm:text-4xl">Simple memories, written with love.</h1>
        <p className="mt-3 max-w-2xl text-slate-300">No photos or videos needed — just the words that make the friendship feel real.</p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2">
        {profile.memories.map((memory, index) => (
          <motion.div
            key={memory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="glass rounded-[1.75rem] p-6"
          >
            <div className="inline-flex rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 p-3 text-violet-300">
              <FiHeart className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">Memory {index + 1}</h2>
            <p className="mt-2 text-slate-400">{memory}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Memories;
