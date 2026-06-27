import { motion } from 'framer-motion';
import { getFriendContent } from '../data/friends';

const LetterPage = () => {
  const profile = getFriendContent();

  return (
    <div className="flex min-h-[70vh] items-center justify-center py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-2xl shadow-violet-500/10 backdrop-blur-xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-violet-300">Secret letter</p>
            <h1 className="mt-2 text-3xl font-black text-white">For {profile.name}</h1>
          </div>
          <div className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">Open with care</div>
        </div>
        <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/50 p-6 shadow-inner shadow-black/40">
          <p className="font-handwriting text-2xl leading-10 text-slate-200 sm:text-3xl">
            {profile.letter}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default LetterPage;
