import { motion } from 'motion/react';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    id: 'original',
    name: 'Original',
    tagline: 'The 23-Flavor Classic',
    desc: 'The unique blend of 23 flavors that started it all. Accept no substitutes.',
    color: 'from-[#711F25] to-[#3A0D11]',
    accent: '#711F25'
  },
  {
    id: 'zero',
    name: 'Zero Sugar',
    tagline: 'Zero Sugar. 100% Dr Pepper.',
    desc: 'All the 23 flavors you love, with zero sugar. The sweet paradox.',
    color: 'from-[#1A1A1A] to-[#000000]',
    accent: '#444444'
  },
  {
    id: 'cherry',
    name: 'Cherry',
    tagline: 'A Kiss of Cherry',
    desc: 'The classic 23 flavors enhanced with a smooth, sweet cherry finish.',
    color: 'from-[#990000] to-[#4A0000]',
    accent: '#FF0000'
  },
  {
    id: 'cream',
    name: 'Cream Soda',
    tagline: 'Smooth & Delicious',
    desc: 'A smoother, creamier take on the classic 23 flavors. Pure indulgence.',
    color: 'from-[#C4A484] to-[#8B5A2B]',
    accent: '#D2B48C'
  }
];

export default function Products() {
  const [activeProduct, setActiveProduct] = useState(products[0]);
  const [isHovered, setIsHovered] = useState<string | null>(null);

  return (
    <section id="flavors" className="py-24 bg-dp-black relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-7xl uppercase mb-4"
          >
            Choose Your <span className="text-dp-red">Flavor</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            From the classic 23 flavors to our bold new variations, find the Dr Pepper that speaks to your soul.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Product Selector */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {products.map((product) => (
              <motion.div
                key={product.id}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
                  activeProduct.id === product.id 
                    ? 'bg-white/10 border-white/20 shadow-lg' 
                    : 'bg-transparent border-transparent hover:bg-white/5'
                }`}
                onClick={() => setActiveProduct(product)}
                onMouseEnter={() => setIsHovered(product.id)}
                onMouseLeave={() => setIsHovered(null)}
                whileHover={{ x: 10 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-2xl uppercase tracking-wide mb-1 flex items-center gap-3">
                      {product.name}
                      {activeProduct.id === product.id && (
                        <motion.span 
                          layoutId="activeDot"
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: product.accent }}
                        />
                      )}
                    </h3>
                    <p className="text-sm text-gray-400">{product.tagline}</p>
                  </div>
                  <motion.div
                    animate={{ 
                      x: isHovered === product.id || activeProduct.id === product.id ? 0 : -10,
                      opacity: isHovered === product.id || activeProduct.id === product.id ? 1 : 0
                    }}
                  >
                    <ArrowRight size={20} style={{ color: product.accent }} />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Product Display */}
          <div className="lg:col-span-7 relative h-[500px] flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent rounded-3xl border border-white/10 overflow-hidden">
              {/* Dynamic Background Glow */}
              <motion.div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 blur-[100px] opacity-30 rounded-full transition-colors duration-700"
                style={{ backgroundColor: activeProduct.accent }}
              />
              
              <div className="relative h-full flex flex-col md:flex-row items-center justify-center p-8 gap-8">
                {/* Simulated Product Image */}
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className={`w-48 h-80 rounded-[30px] bg-gradient-to-br ${activeProduct.color} shadow-2xl border-t border-l border-white/20 flex flex-col items-center justify-center relative z-10`}
                  style={{
                    boxShadow: 'inset -5px -5px 15px rgba(0,0,0,0.5), inset 5px 5px 15px rgba(255,255,255,0.2), 0 20px 40px rgba(0,0,0,0.5)'
                  }}
                >
                  <div className="absolute top-0 w-full h-6 bg-gradient-to-b from-gray-300 to-gray-500 rounded-t-[30px]"></div>
                  <div className="absolute bottom-0 w-full h-6 bg-gradient-to-t from-gray-400 to-gray-600 rounded-b-[30px]"></div>
                  <div className="font-display text-4xl italic text-white transform -rotate-12 tracking-tighter drop-shadow-md text-center leading-none">
                    Dr<br/>Pepper
                    {activeProduct.id !== 'original' && (
                      <span className="block text-sm mt-2 font-sans not-italic tracking-widest">{activeProduct.name}</span>
                    )}
                  </div>
                </motion.div>

                {/* Product Info Panel */}
                <motion.div
                  key={`info-${activeProduct.id}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex-1 max-w-sm text-center md:text-left"
                >
                  <h4 className="font-display text-3xl uppercase mb-4">{activeProduct.name}</h4>
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    {activeProduct.desc}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button 
                      className="px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all hover:scale-105"
                      style={{ backgroundColor: activeProduct.accent, color: activeProduct.id === 'cream' ? '#000' : '#fff' }}
                    >
                      Buy Now
                    </button>
                    <button className="glass-panel px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-white/10 transition-colors">
                      Nutrition Info
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
