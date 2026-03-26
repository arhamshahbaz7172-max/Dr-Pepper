import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);

  return (
    <section id="story" ref={ref} className="py-32 bg-dp-black relative overflow-hidden">
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-dp-red to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-dp-red to-transparent" />
        <motion.div 
          style={{ y: y1 }}
          className="absolute -left-64 top-1/4 w-[500px] h-[500px] rounded-full bg-dp-red/20 blur-[120px]"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute -right-64 bottom-1/4 w-[500px] h-[500px] rounded-full bg-dp-red/10 blur-[120px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Typographic Art */}
          <div className="relative h-[400px] md:h-[600px] flex items-center justify-center">
            <motion.div style={{ opacity }} className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-[20rem] md:text-[30rem] leading-none text-white/5 select-none">
                23
              </span>
            </motion.div>
            
            <div className="relative z-10 grid grid-cols-2 gap-4 w-full max-w-md">
              {[
                { title: 'Born', desc: '1885 in Waco, TX' },
                { title: 'Flavors', desc: '23 Secret Ingredients' },
                { title: 'Status', desc: 'Often Imitated' },
                { title: 'Result', desc: 'Never Duplicated' }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-panel p-6 rounded-2xl border-l-2 border-l-dp-red"
                >
                  <h4 className="font-display text-xl uppercase text-gray-400 mb-1">{stat.title}</h4>
                  <p className="font-bold text-lg">{stat.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Story Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-5xl md:text-7xl uppercase mb-6 leading-tight">
                Not an Apple.<br/>
                Not an Orange.<br/>
                <span className="text-dp-red">Not a Cola.</span>
              </h2>
              
              <div className="space-y-6 text-gray-300 text-lg font-light leading-relaxed">
                <p>
                  Created by a pharmacist in Waco, Texas in 1885, Dr Pepper is the oldest major soft drink in the United States. It's a unique blend of 23 flavors.
                </p>
                <p>
                  People have tried to guess the formula for over a century. Is it cherry? Licorice? Amaretto? Vanilla? Blackberry? 
                </p>
                <p className="text-white font-medium text-xl border-l-4 border-dp-red pl-6 py-2 my-8">
                  The truth is, it's none of them and all of them. It's Dr Pepper.
                </p>
                <p>
                  We don't fit into a category because we created our own. We are for the individuals, the ones who stand out, the ones who crave something different.
                </p>
              </div>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-10 border-b-2 border-dp-red pb-1 text-sm font-bold uppercase tracking-widest hover:text-dp-red transition-colors flex items-center gap-2"
              >
                Read the Full History
              </motion.button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
