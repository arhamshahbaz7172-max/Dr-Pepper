import { motion } from 'motion/react';
import { Instagram, Twitter, Heart, MessageCircle } from 'lucide-react';

const posts = [
  { id: 1, type: 'image', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop', likes: '12.4k', comments: '342', handle: '@pepperfan99' },
  { id: 2, type: 'text', text: "Nothing hits quite like an ice cold Dr Pepper at 3PM. #23Flavors #DrPepperVibes", likes: '4.2k', comments: '89', handle: '@sodacritique' },
  { id: 3, type: 'image', img: 'https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=600&auto=format&fit=crop', likes: '8.9k', comments: '156', handle: '@aesthetic_drinks' },
  { id: 4, type: 'image', img: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=600&auto=format&fit=crop', likes: '21.1k', comments: '890', handle: '@gamer_fuel' },
  { id: 5, type: 'text', text: "My personality is 50% water, 50% Dr Pepper Zero Sugar.", likes: '15.6k', comments: '421', handle: '@zerohero' },
  { id: 6, type: 'image', img: 'https://images.unsplash.com/photo-1629203851288-7ecebea5f515?q=80&w=600&auto=format&fit=crop', likes: '9.3k', comments: '210', handle: '@cherry_lover' },
];

export default function Social() {
  return (
    <section id="community" className="py-24 bg-dp-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="font-display text-4xl md:text-6xl uppercase mb-2">
              The <span className="text-dp-red">Pepper</span> Pack
            </h2>
            <p className="text-gray-400">Join the community. Share your vibe.</p>
          </div>
          <div className="flex gap-4">
            <span className="text-sm font-bold tracking-widest uppercase text-white/50 bg-white/5 px-4 py-2 rounded-full">#DrPepperVibes</span>
            <span className="text-sm font-bold tracking-widest uppercase text-white/50 bg-white/5 px-4 py-2 rounded-full">#23Flavors</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-panel rounded-2xl overflow-hidden group cursor-pointer flex flex-col h-80"
            >
              {post.type === 'image' ? (
                <div className="relative flex-1 overflow-hidden">
                  <div className="absolute inset-0 bg-dp-red/20 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500"></div>
                  <img src={post.img} alt="User generated content" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110" />
                  <div className="absolute top-4 right-4 z-20">
                    <Instagram size={20} className="text-white drop-shadow-md" />
                  </div>
                </div>
              ) : (
                <div className="flex-1 p-8 flex flex-col justify-center bg-gradient-to-br from-gray-900 to-black relative">
                  <div className="absolute top-4 right-4 text-blue-400">
                    <Twitter size={20} />
                  </div>
                  <p className="text-xl font-medium leading-snug">"{post.text}"</p>
                </div>
              )}
              
              <div className="p-4 bg-black/50 border-t border-white/10 flex justify-between items-center">
                <span className="text-sm font-bold text-gray-300">{post.handle}</span>
                <div className="flex gap-4 text-gray-400 text-sm">
                  <span className="flex items-center gap-1 hover:text-dp-red transition-colors"><Heart size={14} /> {post.likes}</span>
                  <span className="flex items-center gap-1 hover:text-white transition-colors"><MessageCircle size={14} /> {post.comments}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="glass-panel px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-white/10 transition-colors inline-flex items-center gap-2">
            Load More <Instagram size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
