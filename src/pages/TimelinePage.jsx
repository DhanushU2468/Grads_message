import { motion } from 'framer-motion';
import { getFriendContent } from '../data/friends';

const TimelinePage = () => {
  const profile = getFriendContent();

  return (
    <div className="space-y-8 py-8 sm:py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-dark rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Timeline</p>
        <h1 className="mt-3 text-3xl font-black text-white sm:text-4xl">A bloom of moments across the years.</h1>
      </motion.div>

      <div className="relative space-y-6">
        {profile.timeline.map((item, index) => (
          <motion.div
            key={item.date}
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass relative ml-4 rounded-[1.5rem] p-6 pl-8 sm:ml-10"
          >
            <div className="absolute -left-2 top-6 h-4 w-4 rounded-full border-4 border-violet-500 bg-slate-950 sm:-left-5" />
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">{item.date}</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{item.title}</h2>
            <p className="mt-2 text-slate-400">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TimelinePage;
