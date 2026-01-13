import { useEffect } from 'react';
import { motion } from 'motion/react';
import { PartyPopper, CheckCircle2 } from 'lucide-react';

interface TestCompletionProps {
  onNext: () => void;
}

export default function TestCompletion({ onNext }: TestCompletionProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onNext();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: ['#00E5FF', '#7C5CFF', '#2EF2B1', '#FFB703'][i % 4],
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.2,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Confetti animation */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`confetti-${i}`}
          className="absolute w-3 h-3 rounded-sm"
          style={{
            background: ['#00E5FF', '#7C5CFF', '#2EF2B1', '#FFB703'][i % 4],
            left: `${50 + (Math.random() - 0.5) * 60}%`,
            top: '20%',
          }}
          initial={{ y: 0, opacity: 1, rotate: 0 }}
          animate={{
            y: [0, 400],
            x: [(Math.random() - 0.5) * 200],
            opacity: [1, 0],
            rotate: [0, Math.random() * 720],
          }}
          transition={{
            duration: 1.5,
            delay: i * 0.05,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 15,
            delay: 0.2,
          }}
          className="mb-8 relative"
        >
          {/* Glow rings */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] blur-2xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] p-[3px]">
            <div className="w-full h-full rounded-full bg-[#0E1324] flex items-center justify-center">
              <PartyPopper className="w-14 h-14 text-[#00E5FF]" strokeWidth={2} />
            </div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl font-bold text-[#E6E9F0] mb-3 text-center"
        >
          Great job!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-[#9AA3B2] text-lg text-center max-w-sm mb-8"
        >
          We're analyzing your answers to create your personalized learning path
        </motion.p>

        {/* Progress indicators */}
        <div className="space-y-3 w-full max-w-sm">
          {[
            { label: 'Analyzing responses', delay: 0.6 },
            { label: 'Calculating level', delay: 0.9 },
            { label: 'Building your path', delay: 1.2 },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: item.delay }}
              className="flex items-center gap-3 p-4 rounded-2xl bg-[#1a2033]/40 backdrop-blur-sm border border-[#2a3347]"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: item.delay + 0.2 }}
                className="w-6 h-6 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] flex items-center justify-center"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0E1324]" strokeWidth={3} />
              </motion.div>
              <span className="text-[#E6E9F0] font-medium">{item.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Loading dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12 flex gap-2"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 rounded-full bg-[#00E5FF]"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
