import { motion } from 'framer-motion';
import LoginForm from '../components/LoginForm';

const Login = () => {
  return (
    <div className="flex min-h-screen items-center justify-center py-10 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="w-full max-w-4xl rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-2xl shadow-violet-500/10 backdrop-blur-xl sm:p-8"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-200">
              <span>✨</span>
              <span>Welcome to your friendship portal</span>
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                Sign in to see your friend’s story.
              </h1>
              <p className="max-w-xl text-lg text-slate-300">
                A simple portal with your friend’s name, role, and story waiting for you after login.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">Simple login</span>
              <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">Friend details</span>
              <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">Safe access</span>
            </div>
          </div>

          <LoginForm />
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
