import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useLocation, Link } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';
import ASLogo from '../../imports/AS.svg';

const ACCENT = '#F7FF00';
const MUTED = '#a3a3a3';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Work',     href: '/#work' },
    { label: 'Creative Lab', href: '/#creative' },
    { label: 'Contact',  href: '/#contact' },
  ];

  const isActive = (href: string) => {
    return pathname === '/';
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b border-border transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(10,10,10,0.95)' : 'rgba(10,10,10,0.80)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Decorative top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-50 pointer-events-none" />

      <div className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex items-center justify-between h-16 md:h-20 relative">

          {/* Left: Logo */}
          <div className="flex items-center shrink-0">
            <Link to="/" onClick={() => window.scrollTo(0, 0)} className="block">
              <ImageWithFallback src={ASLogo} alt="AS Logo" className="h-5 md:h-6 w-auto" />
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {navItems.map((item, index) => {
              const active = false; // with hash nav, active state could be based on intersection observer, but for now we just rely on hover
              const hovered = hoveredItem === item.label;
              const highlighted = active || hovered;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={item.href}
                    onMouseEnter={() => setHoveredItem(item.label)}
                    onMouseLeave={() => setHoveredItem(null)}
                    style={{
                      color: highlighted ? ACCENT : MUTED,
                      transition: 'color 0.2s ease',
                    }}
                    className="nav-glitch relative px-4 py-2 text-sm block"
                  >
                    <span className="nav-glitch__label">
                      {item.label}
                      <span aria-hidden="true" className="nav-glitch__slice nav-glitch__slice--top">
                        {item.label}
                      </span>
                      <span aria-hidden="true" className="nav-glitch__slice nav-glitch__slice--bottom">
                        {item.label}
                      </span>
                    </span>
                    {/* Underline */}
                    <span
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: '1rem',
                        right: '1rem',
                        height: '1px',
                        backgroundColor: ACCENT,
                        transform: highlighted ? 'scaleX(1)' : 'scaleX(0)',
                        transformOrigin: 'left',
                        transition: 'transform 0.3s ease',
                        display: 'block',
                      }}
                    />
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Right: Mobile Menu Button */}
          <div className="flex items-center justify-end shrink-0 md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center -mr-2"
              aria-label="Toggle menu"
              style={{ color: '#f5f5f5' }}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <motion.div
        initial={false}
        animate={isMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden border-t border-border overflow-hidden"
        style={{ backgroundColor: '#141414' }}
      >
        <nav className="flex flex-col px-4 py-6 gap-2">
          {navItems.map((item, index) => {
            const active = false;
            return (
              <motion.div
                key={item.label}
                initial={{ x: -20, opacity: 0 }}
                animate={isMenuOpen ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={item.href}
                  className="nav-glitch text-base py-3 pl-4 border-l-2 min-h-[44px] flex items-center transition-colors duration-200"
                  style={{
                    color: active ? ACCENT : MUTED,
                    borderColor: active ? ACCENT : 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = ACCENT;
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = ACCENT;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = active ? ACCENT : MUTED;
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = active ? ACCENT : 'transparent';
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="nav-glitch__label">
                    {item.label}
                    <span aria-hidden="true" className="nav-glitch__slice nav-glitch__slice--top">
                      {item.label}
                    </span>
                    <span aria-hidden="true" className="nav-glitch__slice nav-glitch__slice--bottom">
                      {item.label}
                    </span>
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </nav>
      </motion.div>
    </header>
  );
}
