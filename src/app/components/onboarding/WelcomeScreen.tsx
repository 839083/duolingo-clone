import { motion } from 'motion/react';
import { Sparkles, Zap, Trophy, Globe } from 'lucide-react';

interface WelcomeScreenProps {
  onNext: () => void;
}

export default function WelcomeScreen({ onNext }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 pt-20 pb-8">
      {/* Header */}
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="mb-8"
        >
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] p-[2px]">
            <div className="w-full h-full rounded-3xl bg-[#0E1324] flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-[#00E5FF]" strokeWidth={2} />
            </div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-bold text-[#E6E9F0] mb-4 leading-tight"
        >
          Welcome to<br />
          <span className="bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF] bg-clip-text text-transparent">
            Lexigo
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-[#9AA3B2] text-lg max-w-sm mb-12"
        >
          Master any language with personalized lessons, interactive exercises, and real progress tracking
        </motion.p>

        {/* Feature highlights */}
        <div className="grid gap-4 w-full max-w-sm mb-8">
          {[
            { icon: Globe, text: '40+ Languages', color: '#00E5FF' },
            { icon: Zap, text: 'Bite-sized lessons', color: '#7C5CFF' },
            { icon: Trophy, text: 'Track your progress', color: '#2EF2B1' },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-center gap-4 p-4 rounded-2xl bg-[#1a2033]/40 backdrop-blur-sm border border-[#2a3347]"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${feature.color}20` }}
              >
                <feature.icon
                  className="w-5 h-5"
                  style={{ color: feature.color }}
                />
              </div>
              <span className="text-[#E6E9F0] font-medium">{feature.text}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onNext}
        className="w-full max-w-sm py-5 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF] text-[#0E1324] font-bold text-lg shadow-lg shadow-[#00E5FF]/20 relative overflow-hidden group"
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#7C5CFF] to-[#00E5FF] opacity-0 group-hover:opacity-100 transition-opacity"
          transition={{ duration: 0.3 }}
        />
        <span className="relative z-10">Get Started</span>
      </motion.button>
    </div>
  );
}
