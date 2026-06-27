import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex min-h-[70vh] items-center justify-center py-10">
      <div className="rounded-[2rem] border border-white/10 bg-white/10 p-10 text-center shadow-2xl shadow-violet-500/10 backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.35em] text-violet-300">404</p>
        <h1 className="mt-3 text-3xl font-black text-white">This page wandered off.</h1>
        <p className="mt-3 text-slate-300">The path you clicked doesn’t exist, but the portal is still here.</p>
        <Link to="/dashboard" className="mt-6 inline-flex rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white">Return home</Link>
      </div>
    </div>
  );
};

export default NotFound;
