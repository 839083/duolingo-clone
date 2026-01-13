import { motion } from 'motion/react';
import { Zap, Star, Award, Gift } from 'lucide-react';

interface XPRewardsProps {
  onNext: () => void;
}

export default function XPRewards({ onNext }: XPRewardsProps) {
  const rewards = [
    { xp: 10, activity: 'Complete a lesson', icon: '📚' },
    { xp: 5, activity: 'Practice flashcards', icon: '🎯' },
    { xp: 20, activity: 'Perfect quiz score', icon: '⭐' },
    { xp: 15, activity: 'Daily goal achieved', icon: '🔥' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* XP Badge */}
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
        {/* Animated particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-[#FFB703]"
            style={{
              left: '50%',
              top: '50%',
            }}
            animate={{
              x: [0, Math.cos((i * Math.PI * 2) / 8) * 60],
              y: [0, Math.sin((i * Math.PI * 2) / 8) * 60],
              opacity: [1, 0],
              scale: [1, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.1,
              ease: 'easeOut',
            }}
          />
        ))}

        {/* Glow */}
        <motion.div
          className="absolute inset-0 rounded-full bg-[#FFB703] blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-[#FFB703] to-[#FF6B35] p-[3px]">
          <div className="w-full h-full rounded-full bg-[#0E1324] flex items-center justify-center">
            <Zap className="w-14 h-14 text-[#FFB703]" strokeWidth={2} fill="#FFB703" />
          </div>
        </div>

        {/* XP counter */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FFB703] to-[#FF6B35] text-[#0E1324] font-bold shadow-lg"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            +50 XP
          </motion.span>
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
          Earn XP & Rewards
        </h1>
        <p className="text-[#9AA3B2] text-lg max-w-sm">
          Level up, unlock achievements, and track your progress
        </p>
      </motion.div>

      {/* Current level preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-md mb-8 p-6 rounded-3xl bg-gradient-to-br from-[#00E5FF]/10 to-[#7C5CFF]/10 border border-[#00E5FF]/20 backdrop-blur-sm"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] flex items-center justify-center font-bold text-[#0E1324] text-xl">
              1
            </div>
            <div>
              <p className="text-[#9AA3B2] text-sm">Current Level</p>
              <p className="text-[#E6E9F0] font-bold text-lg">Novice</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[#00E5FF] font-bold text-2xl">50</p>
            <p className="text-[#9AA3B2] text-sm">Total XP</p>
          </div>
        </div>

        {/* Progress to next level */}
        <div>
          <div className="flex justify-between text-xs text-[#9AA3B2] mb-2">
            <span>Level 1</span>
            <span>50 / 100 XP</span>
            <span>Level 2</span>
          </div>
          <div className="h-2 rounded-full bg-[#1a2033]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF]"
              initial={{ width: 0 }}
              animate={{ width: '50%' }}
              transition={{ delay: 0.6, duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>
      </motion.div>

      {/* XP earning activities */}
      <div className="w-full max-w-md mb-8">
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[#E6E9F0] font-semibold mb-4"
        >
          How to earn XP:
        </motion.h3>
        <div className="space-y-3">
          {rewards.map((reward, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-2xl bg-[#1a2033]/60 backdrop-blur-sm border border-[#2a3347]"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{reward.icon}</span>
                <span className="text-[#E6E9F0]">{reward.activity}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#FFB703]/20 to-[#FF6B35]/20 border border-[#FFB703]/30">
                <Zap className="w-4 h-4 text-[#FFB703]" fill="#FFB703" strokeWidth={0} />
                <span className="text-[#FFB703] font-bold text-sm">+{reward.xp}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bonus features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="w-full max-w-md grid grid-cols-3 gap-3 mb-8"
      >
        {[
          { icon: Star, label: 'Achievements', color: '#FFB703' },
          { icon: Award, label: 'Badges', color: '#7C5CFF' },
          { icon: Gift, label: 'Rewards', color: '#2EF2B1' },
        ].map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1 + index * 0.1 }}
            className="p-4 rounded-2xl bg-[#1a2033]/40 backdrop-blur-sm border border-[#2a3347] text-center"
          >
            <div
              className="w-10 h-10 mx-auto mb-2 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${feature.color}20` }}
            >
              <feature.icon className="w-5 h-5" style={{ color: feature.color }} strokeWidth={2} />
            </div>
            <p className="text-[#9AA3B2] text-xs">{feature.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Continue button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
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
