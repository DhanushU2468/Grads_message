import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiHome, FiLogOut, FiMail, FiMenu, FiX } from 'react-icons/fi';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: FiHome },
  { to: '/my-letter', label: 'My Letter', icon: FiMail },
];

const navVariants = {
  hidden: { y: -80, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const linkContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.3 },
  },
};

const linkVariants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

const sidebarVariants = {
  hidden: { x: '100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: { duration: 0.3, ease: 'easeIn' },
  },
};

const sidebarLinkVariants = {
  hidden: { x: 40, opacity: 0 },
  visible: (i) => ({
    x: 0,
    opacity: 1,
    transition: { delay: i * 0.07, duration: 0.35, ease: 'easeOut' },
  }),
  exit: { x: 40, opacity: 0, transition: { duration: 0.15 } },
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const closeMobile = () => setMobileOpen(false);

  const activeLinkClasses =
    'text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400';
  const inactiveLinkClasses =
    'text-white/60 hover:text-white/90 transition-colors duration-300';

  return (
    <>
      {/* ─── Desktop & Mobile Navbar ─── */}
      <motion.nav
        variants={navVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/8 dark:bg-[#0a0a1a]/70 backdrop-blur-2xl shadow-xl shadow-violet-500/5 border-b border-white/10'
            : 'bg-white/5 dark:bg-white/5 backdrop-blur-xl border-b border-white/10'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* ─── Logo ─── */}
            <NavLink to="/dashboard" className="group flex items-center gap-2">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-violet-400 via-cyan-400 to-rose-400 bg-clip-text text-transparent"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                FriendVerse
              </motion.span>
              <span className="hidden sm:block text-lg">✨</span>
            </NavLink>

            {/* ─── Desktop Nav Links ─── */}
            <motion.ul
              variants={linkContainerVariants}
              initial="hidden"
              animate="visible"
              className="hidden md:flex items-center gap-1"
            >
              {navItems.map((item) => (
                <motion.li key={item.to} variants={linkVariants}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        isActive ? activeLinkClasses : inactiveLinkClasses
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <item.icon className="w-4 h-4" style={isActive ? { color: '#8b5cf6' } : {}} />
                        <span>{item.label}</span>
                        {/* Gradient underline for active */}
                        {isActive && (
                          <motion.div
                            layoutId="nav-underline"
                            className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-rose-500"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </motion.li>
              ))}
            </motion.ul>

            {/* ─── Right Section ─── */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <ThemeToggle />

              {/* User section – desktop */}
              <div className="hidden md:flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-xl" role="img" aria-label="avatar">
                    {user?.avatar || '👤'}
                  </span>
                  <span className="text-sm font-medium text-white/80 max-w-[100px] truncate">
                    {user?.displayName || user?.username || 'User'}
                  </span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-rose-400/80 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all duration-300 cursor-pointer"
                >
                  <FiLogOut className="w-4 h-4" />
                  <span>Logout</span>
                </motion.button>
              </div>

              {/* Hamburger – mobile */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileOpen((v) => !v)}
                className="md:hidden relative p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                <AnimatePresence mode="wait">
                  {mobileOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiX className="w-6 h-6" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiMenu className="w-6 h-6" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ─── Mobile Sidebar Overlay ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeMobile}
              className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm md:hidden"
            />

            {/* Sidebar */}
            <motion.aside
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 bottom-0 z-[60] w-72 bg-[#0e0e24]/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl shadow-violet-500/10 md:hidden"
            >
              {/* Ambient glow */}
              <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-violet-600/15 blur-[80px] pointer-events-none" />
              <div className="absolute bottom-20 left-5 w-32 h-32 rounded-full bg-cyan-500/10 blur-[60px] pointer-events-none" />

              {/* Close button */}
              <div className="flex justify-end p-4">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={closeMobile}
                  className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <FiX className="w-5 h-5" />
                </motion.button>
              </div>

              {/* User info */}
              <div className="flex flex-col items-center gap-2 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-white/10 flex items-center justify-center text-3xl">
                  {user?.avatar || '👤'}
                </div>
                <span className="text-sm font-semibold text-white/90">
                  {user?.displayName || user?.username || 'User'}
                </span>
              </div>

              {/* Nav links */}
              <nav className="flex flex-col gap-1 px-4">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.to}
                    custom={i}
                    variants={sidebarLinkVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <NavLink
                      to={item.to}
                      onClick={closeMobile}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                          isActive
                            ? 'bg-gradient-to-r from-violet-500/15 to-cyan-500/10 text-white border border-violet-500/20'
                            : 'text-white/60 hover:text-white hover:bg-white/5'
                        }`
                      }
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              {/* Logout button in sidebar */}
              <div className="absolute bottom-8 inset-x-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    closeMobile();
                    handleLogout();
                  }}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-medium text-rose-400 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/15 transition-all duration-300 cursor-pointer"
                >
                  <FiLogOut className="w-4 h-4" />
                  <span>Logout</span>
                </motion.button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
