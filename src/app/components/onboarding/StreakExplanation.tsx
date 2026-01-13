import { motion } from 'motion/react';
import { Flame, Calendar, Trophy } from 'lucide-react';

interface StreakExplanationProps {
  onNext: () => void;
}

export default function StreakExplanation({ onNext }: StreakExplanationProps) {
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const completedDays = [true, true, true, false, false, false, false];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Animated flame icon */}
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
        {/* Pulsing glow */}
        <motion.div
          className="absolute inset-0 rounded-full bg-[#FFB703] blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-[#FFB703] to-[#FF6B35] p-[3px]">
          <div className="w-full h-full rounded-full bg-[#0E1324] flex items-center justify-center">
            <Flame className="w-14 h-14 text-[#FFB703]" strokeWidth={2} fill="#FFB703" />
          </div>
        </div>

        {/* Streak count */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FFB703] to-[#FF6B35] text-[#0E1324] font-bold text-sm shadow-lg"
        >
          3 Day Streak
        </motion.div>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-8 mt-6"
      >
        <h1 className="text-3xl font-bold text-[#E6E9F0] mb-2">
          Build Your Streak
        </h1>
        <p className="text-[#9AA3B2] text-lg max-w-sm">
          Practice daily to maintain your streak and stay motivated
        </p>
      </motion.div>

      {/* Week calendar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-md mb-8"
      >
        <div className="p-6 rounded-3xl bg-[#1a2033]/60 backdrop-blur-sm border border-[#2a3347]">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-[#00E5FF]" />
            <h3 className="text-[#E6E9F0] font-semibold">This Week</h3>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day, index) => (
              <motion.div
                key={day}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                className="text-center"
              >
                <p className="text-[#9AA3B2] text-xs mb-2">{day}</p>
                <div
                  className={`w-10 h-10 mx-auto rounded-xl flex items-center justify-center transition-all ${
                    completedDays[index]
                      ? 'bg-gradient-to-br from-[#FFB703] to-[#FF6B35]'
                      : 'bg-[#1a2033] border-2 border-dashed border-[#2a3347]'
                  }`}
                >
                  {completedDays[index] && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6 + index * 0.05 }}
                    >
                      <Flame className="w-5 h-5 text-[#0E1324]" fill="#0E1324" />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Benefits */}
      <div className="w-full max-w-md space-y-3 mb-8">
        {[
          {
            icon: Trophy,
            title: 'Earn rewards',
            description: 'Unlock achievements and badges',
            color: '#2EF2B1',
          },
          {
            icon: Flame,
            title: 'Stay motivated',
            description: "Don't break the chain",
            color: '#FFB703',
          },
        ].map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + index * 0.1 }}
            className="flex items-center gap-4 p-4 rounded-2xl bg-[#1a2033]/40 backdrop-blur-sm border border-[#2a3347]"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${benefit.color}20` }}
            >
              <benefit.icon className="w-6 h-6" style={{ color: benefit.color }} strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h3 className="text-[#E6E9F0] font-semibold">{benefit.title}</h3>
              <p className="text-[#9AA3B2] text-sm">{benefit.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Continue button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onNext}
        className="w-full max-w-md py-5 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF] text-[#0E1324] font-bold text-lg shadow-lg shadow-[#00E5FF]/20"
      >
        Continue
      </motion.button>
    </div>
  );
}
