import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  // Bubble animation setup
  const [bubbles, setBubbles] = useState<{ id: number; left: string; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    const newBubbles = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 20 + 5,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    }));
    setBubbles(newBubbles);
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-dp-dark via-dp-black to-dp-black pt-20">
      {/* Background Bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {bubbles.map((bubble) => (
          <motion.div
            key={bubble.id}
            className="bubble"
            style={{
              left: bubble.left,
              width: bubble.size,
              height: bubble.size,
              bottom: -50,
            }}
            animate={{
              y: [0, -1000],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: bubble.duration,
              repeat: Infinity,
              delay: bubble.delay,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <motion.div 
        style={{ y, opacity, scale }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row items-center justify-between"
      >
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-dp-red font-bold tracking-widest uppercase text-sm md:text-base mb-4 flex items-center justify-center lg:justify-start gap-2">
              <span className="w-8 h-[2px] bg-dp-red inline-block"></span>
              The Original Recipe
            </h2>
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-6 uppercase text-gradient">
              23 Flavors.<br />
              <span className="text-white">One of a Kind.</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8 font-light">
              Experience the bold, mysterious, and unapologetically unique taste that has defied explanation since 1885.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="w-full sm:w-auto bg-dp-red hover:bg-red-800 text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(113,31,37,0.6)]">
                Explore Flavors
              </button>
              <button className="w-full sm:w-auto glass-panel hover:bg-white/10 text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider transition-all">
                Find Near You
              </button>
            </div>
          </motion.div>
        </div>

        {/* Hero Image / 3D Can Illusion */}
        <div className="flex-1 relative w-full max-w-md lg:max-w-lg xl:max-w-xl flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            className="relative z-20"
          >
            {/* Using a placeholder that looks like a can for the demo */}
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotateZ: [0, 2, -2, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
              className="relative w-64 h-96 md:w-80 md:h-[30rem] rounded-[40px] bg-gradient-to-br from-[#8a252c] to-[#3a0d11] shadow-2xl border-t border-l border-white/20 flex flex-col items-center justify-center overflow-hidden"
              style={{
                boxShadow: 'inset -10px -10px 20px rgba(0,0,0,0.5), inset 10px 10px 20px rgba(255,255,255,0.2), 0 20px 40px rgba(0,0,0,0.8)'
              }}
            >
              {/* Can details */}
              <div className="absolute top-0 w-full h-8 bg-gradient-to-b from-gray-300 to-gray-500 rounded-t-[40px]"></div>
              <div className="absolute bottom-0 w-full h-8 bg-gradient-to-t from-gray-400 to-gray-600 rounded-b-[40px]"></div>
              
              <div className="font-display text-5xl md:text-7xl italic text-white transform -rotate-12 tracking-tighter drop-shadow-lg">
                Dr
                <br />
                Pepper
              </div>
              <div className="absolute bottom-16 text-xs font-bold tracking-widest text-white/80 uppercase">
                Est. 1885
              </div>
              
              {/* Condensation drops */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay"></div>
            </motion.div>
            
            {/* Glow effect behind can */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-dp-red/30 blur-[100px] rounded-full -z-10"></div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}
