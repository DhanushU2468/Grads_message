import { motion } from 'framer-motion';
import { FiHeart, FiStar } from 'react-icons/fi';
import { getFriendContent } from '../data/friends';

const FriendProfile = () => {
  const profile = getFriendContent();

  return (
    <div className="space-y-8 py-8 sm:py-10">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2.25rem] border border-white/10 bg-slate-950/40 p-8 shadow-2xl shadow-violet-500/10"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">About your friend</p>
            <h1 className="mt-2 text-3xl font-black text-white">{profile.name}</h1>
            <p className="mt-2 text-slate-300">{profile.role}</p>
          </div>
          <div className="rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-200">
            A simple, kind reminder
          </div>
        </div>
      </motion.section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-[2rem] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-violet-400">
            <FiStar className="h-5 w-5" />
            <p className="text-sm font-semibold uppercase tracking-[0.3em]">Our story</p>
          </div>
          <h2 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">A friendship that feels like home</h2>
          <p className="mt-4 text-slate-400">{profile.story}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {profile.highlights.map((item) => (
              <div key={item} className="rounded-[1.25rem] border border-white/10 bg-white/5 p-4 text-center">
                <p className="text-2xl font-black text-slate-900 dark:text-white">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass rounded-[2rem] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-rose-400">
            <FiHeart className="h-5 w-5" />
            <p className="text-sm font-semibold uppercase tracking-[0.3em]">Favorite memories</p>
          </div>
          <div className="mt-5 space-y-3">
            {profile.memories.map((memory) => (
              <div key={memory} className="rounded-[1.25rem] border border-white/10 bg-white/5 p-4 text-slate-300">
                {memory}
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default FriendProfile;
