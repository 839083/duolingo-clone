import { useState } from 'react';
import { motion } from 'motion/react';
import { Brain, Briefcase, Plane, Users, Heart, GraduationCap } from 'lucide-react';

interface MotivationSelectionProps {
  onSelect: (motivation: string) => void;
}

const motivations = [
  {
    id: 'personal',
    title: 'Personal Growth',
    description: 'Expand my mind and learn something new',
    icon: Brain,
    gradient: 'from-[#00E5FF] to-[#7C5CFF]',
  },
  {
    id: 'career',
    title: 'Career & Work',
    description: 'Advance my professional opportunities',
    icon: Briefcase,
    gradient: 'from-[#7C5CFF] to-[#00E5FF]',
  },
  {
    id: 'travel',
    title: 'Travel & Culture',
    description: 'Explore the world and connect with locals',
    icon: Plane,
    gradient: 'from-[#00E5FF] to-[#2EF2B1]',
  },
  {
    id: 'family',
    title: 'Family & Friends',
    description: 'Communicate with loved ones',
    icon: Heart,
    gradient: 'from-[#FFB703] to-[#00E5FF]',
  },
  {
    id: 'school',
    title: 'School & Education',
    description: 'Complete coursework or prepare for exams',
    icon: GraduationCap,
    gradient: 'from-[#2EF2B1] to-[#7C5CFF]',
  },
  {
    id: 'social',
    title: 'Social Connection',
    description: 'Meet new people and make friends',
    icon: Users,
    gradient: 'from-[#7C5CFF] to-[#FFB703]',
  },
];

export default function MotivationSelection({ onSelect }: MotivationSelectionProps) {
  const [selected, setSelected] = useState('');

  const handleSelect = (id: string) => {
    setSelected(id);
    setTimeout(() => {
      onSelect(id);
    }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col p-6 pt-16 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-[#E6E9F0] mb-2">
          What's your main goal?
        </h1>
        <p className="text-[#9AA3B2]">
          This helps us personalize your learning experience
        </p>
      </motion.div>

      {/* Motivation cards */}
      <div className="flex-1 overflow-y-auto">
        <div className="grid gap-4 pb-6">
          {motivations.map((motivation, index) => (
            <motion.button
              key={motivation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(motivation.id)}
              className={`relative p-6 rounded-3xl backdrop-blur-sm border-2 transition-all text-left overflow-hidden group ${
                selected === motivation.id
                  ? 'border-[#00E5FF] shadow-lg shadow-[#00E5FF]/20'
                  : 'border-[#2a3347] hover:border-[#00E5FF]/50'
              }`}
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${motivation.gradient} opacity-0 group-hover:opacity-10 transition-opacity ${
                  selected === motivation.id ? 'opacity-10' : ''
                }`}
              />

              {/* Icon glow effect */}
              {selected === motivation.id && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`absolute top-6 left-6 w-14 h-14 rounded-2xl bg-gradient-to-br ${motivation.gradient} blur-xl opacity-60`}
                />
              )}

              {/* Content */}
              <div className="relative z-10 flex items-start gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${
                    selected === motivation.id
                      ? `bg-gradient-to-br ${motivation.gradient}`
                      : 'bg-[#1a2033]'
                  }`}
                >
                  <motivation.icon
                    className={`w-7 h-7 ${
                      selected === motivation.id ? 'text-[#0E1324]' : 'text-[#00E5FF]'
                    }`}
                    strokeWidth={2}
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-[#E6E9F0] font-semibold text-lg mb-1">
                    {motivation.title}
                  </h3>
                  <p className="text-[#9AA3B2] text-sm leading-relaxed">
                    {motivation.description}
                  </p>
                </div>
              </div>

              {/* Selection indicator */}
              {selected === motivation.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`absolute top-4 right-4 w-8 h-8 rounded-full bg-gradient-to-br ${motivation.gradient} flex items-center justify-center`}
                >
                  <motion.div
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                  >
                    <svg
                      className="w-5 h-5 text-[#0E1324]"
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
                        transition={{ duration: 0.3 }}
                      />
                    </svg>
                  </motion.div>
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
