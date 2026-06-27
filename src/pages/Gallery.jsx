import { motion } from 'framer-motion';
import { getFriendContent } from '../data/friends';

const Gallery = () => {
  const profile = getFriendContent();

  return (
    <div className="space-y-8 py-8 sm:py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-dark rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-violet-300">Words & notes</p>
        <h1 className="mt-3 text-3xl font-black text-white sm:text-4xl">A soft collection of your favorite words.</h1>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2">
        {profile.highlights.map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Note {index + 1}</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{item}</h2>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
