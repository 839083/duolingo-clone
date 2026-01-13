import { useState } from 'react';
import { motion } from 'motion/react';
import { Target, Flame, Clock } from 'lucide-react';

interface GoalSettingProps {
  onSet: (minutes: number) => void;
  initialGoal: number;
}

const goals = [
  { minutes: 5, label: 'Casual', subtitle: '5 min/day', icon: '🌱', description: 'Light and easy' },
  { minutes: 10, label: 'Regular', subtitle: '10 min/day', icon: '🎯', description: 'Build a habit' },
  { minutes: 15, label: 'Serious', subtitle: '15 min/day', icon: '🔥', description: 'Make real progress' },
  { minutes: 20, label: 'Intense', subtitle: '20 min/day', icon: '⚡', description: 'Reach fluency faster' },
];

export default function GoalSetting({ onSet, initialGoal }: GoalSettingProps) {
  const [selectedGoal, setSelectedGoal] = useState(initialGoal);

  const handleContinue = () => {
    onSet(selectedGoal);
  };

  return (
    <div className="min-h-screen flex flex-col p-6 pt-16 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-[#E6E9F0] mb-2">
          Set your daily goal
        </h1>
        <p className="text-[#9AA3B2]">
          How much time can you commit each day?
        </p>
      </motion.div>

      {/* Stats preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8 p-6 rounded-3xl bg-gradient-to-br from-[#00E5FF]/10 to-[#7C5CFF]/10 border border-[#00E5FF]/20 backdrop-blur-sm"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] flex items-center justify-center">
              <Target className="w-6 h-6 text-[#0E1324]" strokeWidth={2} />
            </div>
            <div>
              <p className="text-[#9AA3B2] text-sm">Your goal</p>
              <p className="text-[#E6E9F0] text-2xl font-bold">{selectedGoal} min/day</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 rounded-xl bg-[#1a2033]/60">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-[#00E5FF]" />
              <span className="text-[#9AA3B2] text-xs">Per week</span>
            </div>
            <p className="text-[#E6E9F0] font-bold">{selectedGoal * 7} min</p>
          </div>
          <div className="p-3 rounded-xl bg-[#1a2033]/60">
            <div className="flex items-center gap-2 mb-1">
              <Flame className="w-4 h-4 text-[#FFB703]" />
              <span className="text-[#9AA3B2] text-xs">Streak goal</span>
            </div>
            <p className="text-[#E6E9F0] font-bold">7 days</p>
          </div>
        </div>
      </motion.div>

      {/* Goal options */}
      <div className="flex-1 overflow-y-auto mb-6">
        <div className="grid gap-3">
          {goals.map((goal, index) => (
            <motion.button
              key={goal.minutes}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedGoal(goal.minutes)}
              className={`relative p-5 rounded-2xl backdrop-blur-sm border-2 transition-all text-left overflow-hidden ${
                selectedGoal === goal.minutes
                  ? 'bg-[#00E5FF]/10 border-[#00E5FF] shadow-lg shadow-[#00E5FF]/20'
                  : 'bg-[#1a2033]/40 border-[#2a3347] hover:border-[#00E5FF]/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl">{goal.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-[#E6E9F0] font-semibold text-lg">
                      {goal.label}
                    </h3>
                    <span className="px-2 py-0.5 rounded-lg bg-[#00E5FF]/20 text-[#00E5FF] text-xs font-medium">
                      {goal.subtitle}
                    </span>
                  </div>
                  <p className="text-[#9AA3B2] text-sm">{goal.description}</p>
                </div>
                {selectedGoal === goal.minutes && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-6 h-6 rounded-full bg-[#00E5FF] flex items-center justify-center"
                  >
                    <svg
                      className="w-4 h-4 text-[#0E1324]"
                      fill="none"
                      strokeWidth={3}
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </motion.div>
                )}
              </div>

              {selectedGoal === goal.minutes && (
                <motion.div
                  layoutId="goal-glow"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00E5FF]/20 to-[#7C5CFF]/20 -z-10 blur-xl"
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Continue button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleContinue}
        className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF] text-[#0E1324] font-bold text-lg shadow-lg shadow-[#00E5FF]/20"
      >
        Continue
      </motion.button>
    </div>
  );
}
