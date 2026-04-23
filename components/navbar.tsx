'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Search,
  FileText,
  MessageSquare,
  User,
  Bell,
  Settings,
  Menu,
  X,
  Compass,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserAvatar } from './user-avatar';
import { cn } from '@/lib/utils';
import { currentProfile } from '@/data/profiles';
import { getUnreadCount } from '@/data/notifications';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/explore', label: 'Explore', icon: Compass },
  { href: '/search', label: 'Search', icon: Search },
  { href: '/posts', label: 'Posts', icon: FileText },
  { href: '/messages', label: 'Messages', icon: MessageSquare }
];

const userLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: User },
  { href: '/notifications', label: 'Notifications', icon: Bell },
  { href: '/settings', label: 'Settings', icon: Settings }
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const unreadCount = getUnreadCount('user-1');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Desktop Navbar */}
      <header
        className={cn(
          'hidden md:block fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled 
            ? 'glass-strong py-2' 
            : 'py-4 bg-gradient-to-b from-background/80 to-transparent'
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <motion.div 
              className="relative w-9 h-9"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-xl blur-md opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="relative w-full h-full rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
            </motion.div>
            <span className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
              ZEROI
            </span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-1 p-1 rounded-2xl bg-secondary/30 backdrop-blur-sm">
            {navLinks.map(link => {
              const isActive = pathname === link.href || 
                (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link key={link.href} href={link.href}>
                  <motion.div
                    className={cn(
                      'relative px-4 py-2 rounded-xl text-sm font-medium transition-colors',
                      isActive 
                        ? 'text-foreground' 
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="navbar-active"
                        className="absolute inset-0 bg-secondary rounded-xl"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative flex items-center gap-2">
                      <link.icon className="w-4 h-4" />
                      {link.label}
                    </span>
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-2">
            <Link href="/notifications">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="ghost" size="icon" className="relative hover:bg-primary/10">
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-background"
                    >
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </motion.span>
                  )}
                </Button>
              </motion.div>
            </Link>
            <Link href="/settings">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                  <Settings className="w-5 h-5" />
                </Button>
              </motion.div>
            </Link>
            <Link href="/dashboard">
              <motion.div 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 hover:opacity-100 transition-opacity" />
                <UserAvatar
                  src={currentProfile.avatar}
                  name={currentProfile.name}
                  size="sm"
                  status={currentProfile.availability}
                  showStatus
                  className="ring-2 ring-border hover:ring-primary/50 transition-all"
                />
              </motion.div>
            </Link>
          </div>
        </nav>
      </header>

      {/* Mobile Bottom Nav - Floating Style */}
      <nav className="md:hidden fixed bottom-4 left-4 right-4 z-50">
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass-strong rounded-2xl shadow-2xl border border-white/10"
        >
          <div className="flex items-center justify-around py-2 px-1">
            {[...navLinks.slice(0, 4), { href: '/dashboard', label: 'Profile', icon: User }].map((link, index) => {
              const isActive = pathname === link.href ||
                (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link key={link.href} href={link.href}>
                  <motion.button
                    className={cn(
                      'relative flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all',
                      isActive
                        ? 'text-primary'
                        : 'text-muted-foreground'
                    )}
                    whileTap={{ scale: 0.9 }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="mobile-nav-active"
                        className="absolute inset-0 bg-primary/10 rounded-xl"
                        transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                      />
                    )}
                    <motion.div
                      className="relative"
                      animate={isActive ? { y: -2 } : { y: 0 }}
                    >
                      <link.icon className={cn('w-5 h-5', isActive && 'drop-shadow-[0_0_8px_var(--primary)]')} />
                    </motion.div>
                    <span className="relative text-[10px] font-medium">{link.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="mobile-nav-indicator"
                        className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-primary"
                      />
                    )}
                  </motion.button>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </nav>

      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 glass-strong py-3 px-4 border-b border-white/5">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-lg blur-sm opacity-50" />
              <div className="relative w-full h-full rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
              </div>
            </div>
            <span className="font-bold text-foreground">ZEROI</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link href="/notifications">
              <Button variant="ghost" size="icon" className="relative h-9 w-9">
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground text-[9px] font-bold rounded-full flex items-center justify-center ring-2 ring-background">
                    {unreadCount}
                  </span>
                )}
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 bg-background/90 backdrop-blur-xl z-50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="md:hidden fixed top-0 right-0 bottom-0 w-80 glass-strong border-l border-white/10 z-50 p-5"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-semibold text-foreground text-lg">Menu</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/5 border border-white/5 mb-8"
              >
                <UserAvatar
                  src={currentProfile.avatar}
                  name={currentProfile.name}
                  size="lg"
                  status={currentProfile.availability}
                  showStatus
                />
                <div>
                  <p className="font-semibold text-foreground">{currentProfile.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{currentProfile.role}</p>
                </div>
              </motion.div>

              <div className="space-y-1">
                {userLinks.map((link, index) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + index * 0.05 }}
                    >
                      <Link href={link.href}>
                        <button
                          className={cn(
                            'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all',
                            isActive
                              ? 'bg-primary/10 text-primary'
                              : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                          )}
                        >
                          <link.icon className="w-5 h-5" />
                          <span className="font-medium">{link.label}</span>
                          {link.href === '/notifications' && unreadCount > 0 && (
                            <span className="ml-auto w-5 h-5 bg-destructive text-destructive-foreground text-xs font-bold rounded-full flex items-center justify-center">
                              {unreadCount}
                            </span>
                          )}
                        </button>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
