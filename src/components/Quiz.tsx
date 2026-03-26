import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { RefreshCw } from 'lucide-react';

const questions = [
  {
    id: 1,
    question: "What's your ideal Friday night?",
    options: [
      { text: "Classic movie & pizza", type: "original" },
      { text: "High-energy gaming session", type: "zero" },
      { text: "Sweet treats & chilling", type: "cherry" },
      { text: "Cozy blanket & a good book", type: "cream" }
    ]
  },
  {
    id: 2,
    question: "Pick a vibe:",
    options: [
      { text: "Timeless & Authentic", type: "original" },
      { text: "Bold & Uncompromising", type: "zero" },
      { text: "Fruity & Fun", type: "cherry" },
      { text: "Smooth & Relaxed", type: "cream" }
    ]
  },
  {
    id: 3,
    question: "How do you handle rules?",
    options: [
      { text: "I respect the classics", type: "original" },
      { text: "I break them", type: "zero" },
      { text: "I add my own twist", type: "cherry" },
      { text: "I go with the flow", type: "cream" }
    ]
  }
];

const results = {
  original: {
    title: "The Purist",
    flavor: "Original Dr Pepper",
    desc: "You appreciate the classics and know that perfection shouldn't be messed with. The 23 flavors are exactly what you need.",
    color: "bg-dp-red"
  },
  zero: {
    title: "The Rebel",
    flavor: "Dr Pepper Zero Sugar",
    desc: "You want it all without the compromise. Bold, intense, and unapologetic.",
    color: "bg-gray-800"
  },
  cherry: {
    title: "The Wildcard",
    flavor: "Dr Pepper Cherry",
    desc: "You like to stand out and add a little extra sweetness to life. You're fun, unpredictable, and vibrant.",
    color: "bg-red-600"
  },
  cream: {
    title: "The Smoothtalker",
    flavor: "Dr Pepper Cream Soda",
    desc: "You're laid back, smooth, and enjoy the finer, sweeter things in life. No rush, just good vibes.",
    color: "bg-[#C4A484]"
  }
};

export default function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({ original: 0, zero: 0, cherry: 0, cream: 0 });
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (type: string) => {
    const newScores = { ...scores, [type]: scores[type] + 1 };
    setScores(newScores);
    
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  const getWinner = () => {
    return Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b) as keyof typeof results;
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setScores({ original: 0, zero: 0, cherry: 0, cream: 0 });
    setShowResult(false);
  };

  return (
    <section id="quiz" className="py-24 bg-gradient-to-b from-dp-black to-[#1a0507] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-6xl uppercase mb-4">
            Discover Your <span className="text-dp-red">Flavor Personality</span>
          </h2>
          <p className="text-gray-400">Take the quiz to find out which of the 23 flavors matches your vibe.</p>
        </div>

        <div className="glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={`q-${currentQ}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <div className="mb-8 flex justify-between items-end border-b border-white/10 pb-4">
                  <span className="text-dp-red font-bold tracking-widest uppercase text-sm">Question {currentQ + 1} of {questions.length}</span>
                  <div className="flex gap-1">
                    {questions.map((_, i) => (
                      <div key={i} className={`h-1 w-8 rounded-full ${i <= currentQ ? 'bg-dp-red' : 'bg-white/20'}`} />
                    ))}
                  </div>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-medium mb-8">{questions[currentQ].question}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {questions[currentQ].options.map((opt, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.1)' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(opt.type)}
                      className="p-4 rounded-xl border border-white/20 text-left transition-colors hover:border-dp-red group"
                    >
                      <span className="block text-lg group-hover:text-white text-gray-300">{opt.text}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center w-full"
              >
                <span className="text-gray-400 uppercase tracking-widest text-sm mb-2 block">Your Match</span>
                <h3 className="font-display text-5xl md:text-6xl uppercase mb-2 text-white">
                  {results[getWinner()].title}
                </h3>
                <div className={`inline-block px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-6 ${results[getWinner()].color} text-white`}>
                  {results[getWinner()].flavor}
                </div>
                <p className="text-gray-300 text-lg max-w-lg mx-auto mb-10">
                  {results[getWinner()].desc}
                </p>
                
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button className="bg-dp-red hover:bg-red-800 text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider transition-all shadow-lg">
                    Get Your Flavor
                  </button>
                  <button 
                    onClick={resetQuiz}
                    className="flex items-center justify-center gap-2 glass-panel hover:bg-white/10 text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider transition-all"
                  >
                    <RefreshCw size={16} />
                    Retake Quiz
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
