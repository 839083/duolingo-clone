import { motion } from 'motion/react';
import { Trophy, TrendingUp, Star } from 'lucide-react';

interface LevelResultProps {
  level: string;
  onNext: () => void;
}

export default function LevelResult({ level, onNext }: LevelResultProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Animated background glow */}
      <motion.div
        className="absolute top-1/4 w-80 h-80 rounded-full bg-[#00E5FF] blur-[150px] opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative z-10 flex flex-col items-center w-full max-w-md">
        {/* Level badge */}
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
          {/* Progress ring */}
          <svg className="w-40 h-40 -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="#1a2033"
              strokeWidth="8"
              fill="none"
            />
            <motion.circle
              cx="80"
              cy="80"
              r="70"
              stroke="url(#gradient)"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 0.65 }}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
              style={{ strokeDasharray: '440', strokeDashoffset: '0' }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00E5FF" />
                <stop offset="100%" stopColor="#7C5CFF" />
              </linearGradient>
            </defs>
          </svg>

          {/* Trophy icon in center */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] flex items-center justify-center">
              <Trophy className="w-10 h-10 text-[#0E1324]" strokeWidth={2} />
            </div>
          </motion.div>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-[#E6E9F0] mb-2">
            You're {level}!
          </h1>
          <p className="text-[#9AA3B2] text-lg">
            Based on your test results
          </p>
        </motion.div>

        {/* Stats cards */}
        <div className="w-full grid grid-cols-2 gap-4 mb-8">
          {[
            {
              icon: Star,
              value: '65%',
              label: 'Accuracy',
              color: '#FFB703',
            },
            {
              icon: TrendingUp,
              value: 'B1',
              label: 'CEFR Level',
              color: '#00E5FF',
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 + index * 0.1 }}
              className="p-5 rounded-2xl bg-[#1a2033]/60 backdrop-blur-sm border border-[#2a3347] text-center"
            >
              <div
                className="w-10 h-10 mx-auto mb-3 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}20` }}
              >
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} strokeWidth={2} />
              </div>
              <p className="text-2xl font-bold text-[#E6E9F0] mb-1">{stat.value}</p>
              <p className="text-[#9AA3B2] text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Info box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="w-full p-6 rounded-3xl bg-gradient-to-br from-[#00E5FF]/10 to-[#7C5CFF]/10 border border-[#00E5FF]/20 backdrop-blur-sm mb-8"
        >
          <h3 className="text-[#E6E9F0] font-semibold mb-2">What this means:</h3>
          <p className="text-[#9AA3B2] text-sm leading-relaxed">
            You have a solid foundation and can handle everyday conversations. We'll help you
            expand your vocabulary and master more complex grammar.
          </p>
        </motion.div>

        {/* Continue button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF] text-[#0E1324] font-bold text-lg shadow-lg shadow-[#00E5FF]/20"
        >
          Continue
        </motion.button>
      </div>
    </div>
  );
}
