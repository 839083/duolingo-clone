import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Rocket } from 'lucide-react';

interface ExperienceLevelProps {
  onSelect: (level: string) => void;
}

export default function ExperienceLevel({ onSelect }: ExperienceLevelProps) {
  const [selected, setSelected] = useState('');

  const handleSelect = (level: string) => {
    setSelected(level);
    setTimeout(() => {
      onSelect(level);
    }, 300);
  };

  const levels = [
    {
      id: 'beginner',
      title: "I'm new to this",
      subtitle: 'Start from the basics',
      icon: BookOpen,
      gradient: 'from-[#00E5FF] to-[#7C5CFF]',
      description: 'Perfect for complete beginners',
      emoji: '🌱',
    },
    {
      id: 'experienced',
      title: 'I know some already',
      subtitle: 'Jump to your level',
      icon: Rocket,
      gradient: 'from-[#7C5CFF] to-[#2EF2B1]',
      description: "We'll assess your skills",
      emoji: '🚀',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <h1 className="text-3xl font-bold text-[#E6E9F0] mb-2">
          What's your experience?
        </h1>
        <p className="text-[#9AA3B2]">
          This helps us customize your learning path
        </p>
      </motion.div>

      <div className="w-full max-w-md space-y-4">
        {levels.map((level, index) => (
          <motion.button
            key={level.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelect(level.id)}
            className={`relative w-full p-8 rounded-3xl backdrop-blur-sm border-2 transition-all text-left overflow-hidden group ${
              selected === level.id
                ? 'border-[#00E5FF] shadow-2xl shadow-[#00E5FF]/30'
                : 'border-[#2a3347] hover:border-[#00E5FF]/50'
            }`}
          >
            {/* Animated background gradient */}
            <motion.div
              className={`absolute inset-0 bg-gradient-to-br ${level.gradient} opacity-0 transition-opacity`}
              animate={{
                opacity: selected === level.id ? 0.15 : 0,
              }}
            />

            {/* Glow effect */}
            {selected === level.id && (
              <>
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${level.gradient} blur-3xl opacity-40`}
                />
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className={`absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-gradient-to-br ${level.gradient} blur-3xl opacity-40`}
                />
              </>
            )}

            {/* Content */}
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                    selected === level.id
                      ? `bg-gradient-to-br ${level.gradient}`
                      : 'bg-[#1a2033]'
                  }`}
                >
                  <level.icon
                    className={`w-8 h-8 ${
                      selected === level.id ? 'text-[#0E1324]' : 'text-[#00E5FF]'
                    }`}
                    strokeWidth={2}
                  />
                </div>
                <span className="text-5xl">{level.emoji}</span>
              </div>

              <h2 className="text-[#E6E9F0] text-2xl font-bold mb-2">
                {level.title}
              </h2>
              <p className="text-[#00E5FF] font-medium mb-1">{level.subtitle}</p>
              <p className="text-[#9AA3B2] text-sm">{level.description}</p>

              {/* Selection indicator */}
              {selected === level.id && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className={`absolute top-6 right-6 w-10 h-10 rounded-full bg-gradient-to-br ${level.gradient} flex items-center justify-center shadow-lg`}
                >
                  <svg
                    className="w-6 h-6 text-[#0E1324]"
                    fill="none"
                    strokeWidth={3}
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <motion.path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    />
                  </svg>
                </motion.div>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-8 text-[#9AA3B2] text-sm text-center"
      >
        Don't worry, you can always adjust this later
      </motion.p>
    </div>
  );
}
