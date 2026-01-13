import { motion } from 'motion/react';
import { Sparkles, Rocket, Trophy, Zap } from 'lucide-react';

interface StartLearningProps {
  language: string;
}

export default function StartLearning({ language }: StartLearningProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-[#00E5FF] blur-[150px] opacity-20"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#7C5CFF] blur-[150px] opacity-20"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.2, 0.25, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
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
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.2,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center max-w-md">
        {/* Hero icon */}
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
          {/* Orbiting icons */}
          {[Zap, Trophy, Sparkles].map((Icon, index) => (
            <motion.div
              key={index}
              className="absolute"
              style={{
                left: '50%',
                top: '50%',
              }}
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'linear',
                delay: index * 0.5,
              }}
            >
              <motion.div
                style={{
                  x: Math.cos((index * 2 * Math.PI) / 3) * 80,
                  y: Math.sin((index * 2 * Math.PI) / 3) * 80,
                }}
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00E5FF]/20 to-[#7C5CFF]/20 backdrop-blur-sm border border-[#00E5FF]/30 flex items-center justify-center"
              >
                <Icon className="w-5 h-5 text-[#00E5FF]" strokeWidth={2} />
              </motion.div>
            </motion.div>
          ))}

          {/* Central glow */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] blur-3xl"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.4, 0.6, 0.4],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Main logo */}
          <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] p-[3px]">
            <div className="w-full h-full rounded-full bg-[#0E1324] flex items-center justify-center">
              <Rocket className="w-16 h-16 text-[#00E5FF]" strokeWidth={2} />
            </div>
          </div>
        </motion.div>

        {/* Success message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center mb-8"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="text-5xl font-bold mb-4"
          >
            <span className="bg-gradient-to-r from-[#00E5FF] via-[#7C5CFF] to-[#2EF2B1] bg-clip-text text-transparent">
              You're all set!
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-[#9AA3B2] text-xl mb-2"
          >
            Your {language || 'language'} journey starts now
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-[#9AA3B2]"
          >
            Let's make today count! 🚀
          </motion.p>
        </motion.div>

        {/* Quick stats preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="w-full grid grid-cols-3 gap-3 mb-10"
        >
          {[
            { value: '0', label: 'Day Streak', color: '#FFB703' },
            { value: '0', label: 'XP Earned', color: '#00E5FF' },
            { value: '1', label: 'Level', color: '#7C5CFF' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.05 }}
              className="p-4 rounded-2xl bg-[#1a2033]/60 backdrop-blur-sm border border-[#2a3347] text-center"
            >
              <p
                className="text-2xl font-bold mb-1"
                style={{ color: stat.color }}
              >
                {stat.value}
              </p>
              <p className="text-[#9AA3B2] text-xs">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Start button with extra emphasis */}
        <motion.button
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1, type: 'spring', stiffness: 200 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-full py-6 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF] text-[#0E1324] font-bold text-xl shadow-2xl shadow-[#00E5FF]/40 overflow-hidden group"
        >
          {/* Animated shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{
              x: ['-200%', '200%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
              ease: 'linear',
            }}
          />

          {/* Button content */}
          <span className="relative z-10 flex items-center justify-center gap-3">
            Start Learning
            <Rocket className="w-6 h-6" strokeWidth={2} />
          </span>

          {/* Pulsing glow */}
          <motion.div
            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF] blur-xl -z-10"
            animate={{
              opacity: [0.5, 0.8, 0.5],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.button>

        {/* Encouragement text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-6 text-[#9AA3B2] text-sm text-center"
        >
          Just a few minutes each day can make a huge difference
        </motion.p>
      </div>
    </div>
  );
}
