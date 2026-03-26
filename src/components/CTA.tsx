import { motion } from 'motion/react';
import { MapPin, Search, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2000&auto=format&fit=crop" 
          alt="Dr Pepper Background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dp-black via-dp-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-dp-red/10 mix-blend-multiply"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-panel rounded-[40px] p-8 md:p-16 border border-white/20 shadow-2xl backdrop-blur-xl bg-black/40 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-5xl md:text-7xl uppercase mb-6 drop-shadow-lg">
              Craving <span className="text-dp-red">One of a Kind?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
              Don't settle for ordinary. Find your favorite 23 flavors at a store near you or get it delivered straight to your door.
            </p>

            <div className="flex flex-col md:flex-row gap-6 justify-center items-center max-w-3xl mx-auto">
              {/* Store Locator Input */}
              <div className="relative w-full md:w-auto flex-1 group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <MapPin className="text-gray-400 group-focus-within:text-dp-red transition-colors" size={20} />
                </div>
                <input 
                  type="text" 
                  placeholder="Enter Zip Code or City" 
                  className="w-full bg-white/10 border border-white/20 rounded-full py-4 pl-12 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-dp-red focus:ring-1 focus:ring-dp-red transition-all"
                />
                <button className="absolute inset-y-2 right-2 bg-dp-red hover:bg-red-800 text-white p-2 rounded-full transition-colors">
                  <Search size={20} />
                </button>
              </div>

              <div className="text-gray-400 font-display italic uppercase">OR</div>

              {/* Delivery CTA */}
              <button className="w-full md:w-auto bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 group">
                Order Delivery
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
