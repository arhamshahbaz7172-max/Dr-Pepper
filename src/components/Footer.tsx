import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-dp-red rounded-full flex items-center justify-center font-display text-sm tracking-tighter italic border border-white/20">
                DP
              </div>
              <span className="font-display text-xl tracking-wide uppercase">Dr Pepper</span>
            </div>
            <p className="text-gray-500 text-sm mb-6">
              The oldest major soft drink in the United States. 23 flavors. One of a kind.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Links Cols */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-white">Products</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-dp-red transition-colors">Original</a></li>
              <li><a href="#" className="hover:text-dp-red transition-colors">Zero Sugar</a></li>
              <li><a href="#" className="hover:text-dp-red transition-colors">Cherry</a></li>
              <li><a href="#" className="hover:text-dp-red transition-colors">Cream Soda</a></li>
              <li><a href="#" className="hover:text-dp-red transition-colors">Strawberries & Cream</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-white">Company</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Our History</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Keurig Dr Pepper</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-white">Legal</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Do Not Sell My Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accessibility</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} Dr Pepper/Seven Up, Inc. All Rights Reserved.
          </p>
          <div className="font-display text-4xl text-white/5 select-none pointer-events-none">
            EST. 1885
          </div>
        </div>
      </div>
    </footer>
  );
}
