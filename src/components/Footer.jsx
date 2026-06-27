import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiGithub,
  FiTwitter,
  FiInstagram,
  FiLinkedin,
  FiHeart,
  FiMail,
} from 'react-icons/fi';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Friends', to: '/friends' },
  { label: 'Messages', to: '/messages' },
  { label: 'Profile', to: '/profile' },
];

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com', label: 'GitHub' },
  { icon: FiTwitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: FiInstagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:hello@friendshipportal.com', label: 'Email' },
];

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const Footer = () => {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.2 });
  const currentYear = new Date().getFullYear();

  return (
    <footer ref={footerRef} className="relative mt-auto">
      {/* Top gradient border */}
      <div className="h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent -mt-px" />

      {/* Glass background */}
      <div className="relative bg-white/5 dark:bg-[#0a0a1a]/60 backdrop-blur-xl border-t border-white/5">
        {/* Ambient glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[200px] bg-violet-600/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-[300px] h-[200px] bg-cyan-500/5 rounded-full blur-[100px]" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="relative max-w-7xl mx-auto px-6 py-12 lg:py-16"
        >
          {/* Three column grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
            {/* Column 1: Logo & Tagline */}
            <motion.div variants={itemVariants} className="space-y-4">
              <Link to="/" className="inline-flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-violet-500/20 group-hover:shadow-violet-500/40 transition-shadow duration-300">
                  <span className="text-xl">💜</span>
                </div>
                <span className="text-xl font-bold gradient-text">
                  Friendship Portal
                </span>
              </Link>
              <p className="text-sm text-gray-400 dark:text-gray-500 leading-relaxed max-w-xs">
                Celebrating the bonds that matter most. Connect, share memories,
                and cherish your friendships — all in one beautiful place.
              </p>

              {/* Mini social row for mobile */}
              <div className="flex gap-3 md:hidden pt-2">
                {socialLinks.map((social) => (
                  <SocialIcon key={social.label} social={social} />
                ))}
              </div>
            </motion.div>

            {/* Column 2: Quick Links */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 dark:text-gray-400">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500 hover:text-violet-400 dark:hover:text-violet-400 transition-colors duration-200"
                    >
                      <span className="w-1 h-1 rounded-full bg-violet-500/50 group-hover:bg-violet-400 group-hover:shadow-[0_0_6px_rgba(139,92,246,0.5)] transition-all duration-200" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Column 3: Social Links */}
            <motion.div
              variants={itemVariants}
              className="hidden md:block space-y-4"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 dark:text-gray-400">
                Connect With Us
              </h3>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <SocialIcon key={social.label} social={social} />
                ))}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-600 pt-2">
                Follow us for updates, tips, and community highlights.
              </p>
            </motion.div>
          </div>

          {/* Bottom bar */}
          <motion.div
            variants={itemVariants}
            className="mt-12 pt-6 border-t border-white/5"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-gray-500 dark:text-gray-600">
                © {currentYear} Friendship Portal. All rights reserved.
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-600 flex items-center gap-1.5">
                Made with{' '}
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex"
                >
                  <FiHeart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                </motion.span>{' '}
                by{' '}
                <span className="font-medium text-gray-400 dark:text-gray-500 hover:text-violet-400 transition-colors duration-200">
                  Dhanush
                </span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

/**
 * Individual social icon button with glassmorphism & hover glow.
 */
const SocialIcon = ({ social }) => {
  const Icon = social.icon;
  return (
    <motion.a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={social.label}
      whileHover={{ scale: 1.15, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="w-10 h-10 rounded-xl bg-white/5 dark:bg-white/5 backdrop-blur-sm
                 border border-white/10 dark:border-white/5
                 flex items-center justify-center
                 text-gray-400 dark:text-gray-500
                 hover:text-violet-400 dark:hover:text-violet-400
                 hover:bg-violet-500/10 hover:border-violet-500/30
                 hover:shadow-lg hover:shadow-violet-500/10
                 transition-all duration-300"
    >
      <Icon className="w-4.5 h-4.5" />
    </motion.a>
  );
};

export default Footer;
