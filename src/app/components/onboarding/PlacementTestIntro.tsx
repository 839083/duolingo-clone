import { motion } from 'motion/react';
import { CheckCircle2, Clock, Target } from 'lucide-react';

interface PlacementTestIntroProps {
  onNext: () => void;
}

export default function PlacementTestIntro({ onNext }: PlacementTestIntroProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="mb-8"
      >
        <div className="relative">
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] blur-2xl opacity-50"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.7, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] p-[2px]">
            <div className="w-full h-full rounded-3xl bg-[#0E1324] flex items-center justify-center">
              <Target className="w-12 h-12 text-[#00E5FF]" strokeWidth={2} />
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-12"
      >
        <h1 className="text-3xl font-bold text-[#E6E9F0] mb-3">
          Quick Placement Test
        </h1>
        <p className="text-[#9AA3B2] text-lg max-w-md">
          Let's find your perfect starting point with a few quick questions
        </p>
      </motion.div>

      {/* Test info cards */}
      <div className="w-full max-w-md space-y-3 mb-12">
        {[
          {
            icon: Clock,
            title: 'Just 2-3 minutes',
            description: 'Quick and painless',
            color: '#00E5FF',
          },
          {
            icon: CheckCircle2,
            title: 'No pressure',
            description: "It's okay to guess or skip",
            color: '#7C5CFF',
          },
          {
            icon: Target,
            title: 'Personalized learning',
            description: 'Get lessons matched to your level',
            color: '#2EF2B1',
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="flex items-center gap-4 p-5 rounded-2xl bg-[#1a2033]/40 backdrop-blur-sm border border-[#2a3347]"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${item.color}20` }}
            >
              <item.icon className="w-6 h-6" style={{ color: item.color }} strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h3 className="text-[#E6E9F0] font-semibold mb-1">{item.title}</h3>
              <p className="text-[#9AA3B2] text-sm">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Start button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onNext}
        className="w-full max-w-md py-5 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF] text-[#0E1324] font-bold text-lg shadow-lg shadow-[#00E5FF]/20 relative overflow-hidden group"
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#7C5CFF] to-[#00E5FF] opacity-0 group-hover:opacity-100 transition-opacity"
        />
        <span className="relative z-10">Start Test</span>
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-4 text-[#9AA3B2] text-sm"
      >
        You can skip this and start from the beginning
      </motion.p>
    </div>
  );
}
