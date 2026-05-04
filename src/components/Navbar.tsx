import React, { useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const navLinks = [
  { name: 'होम', href: '#home' },
  { name: 'हमारे बारे में', href: '#about' },
  { name: 'हमारी सेवाएं', href: '#services' },
  { name: 'सरकारी योजनाएं', href: '#schemes' },
  { name: 'संपर्क', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-orange-600 p-2 rounded-full text-white">
              <Heart size={24} fill="currentColor" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-orange-900 leading-tight">BEFWS</span>
              <span className="text-[10px] text-orange-700 font-medium uppercase tracking-tighter hidden sm:block">Beti Bachao Beti Padhao</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-orange-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-orange-700 transition-shadow shadow-md hover:shadow-lg">
              मदद करें (Donate)
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-orange-100 pb-6 px-4"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-slate-700 hover:text-orange-600 py-2 border-b border-slate-50"
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full bg-orange-600 text-white py-3 rounded-xl font-bold mt-2">
                मदद करें (Donate Now)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
