import { motion } from 'motion/react';
import { Menu, X, MapPin } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 bg-dp-red rounded-full flex items-center justify-center font-display text-xl tracking-tighter italic border-2 border-white/20">
              DP
            </div>
            <span className="font-display text-2xl tracking-wide uppercase">Dr Pepper</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Flavors', 'Story', 'Quiz', 'Community'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wider transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button className="flex items-center gap-2 text-sm font-medium hover:text-dp-red transition-colors">
              <MapPin size={16} />
              Find Store
            </button>
            <button className="bg-dp-red hover:bg-red-800 text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(113,31,37,0.5)]">
              Buy Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass-panel absolute top-20 left-0 w-full border-t border-white/10"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {['Flavors', 'Story', 'Quiz', 'Community'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium uppercase tracking-wider"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3 px-3">
              <button className="flex items-center justify-center gap-2 text-sm font-medium border border-white/20 py-2 rounded-full">
                <MapPin size={16} />
                Find Store
              </button>
              <button className="bg-dp-red text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
                Buy Now
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
