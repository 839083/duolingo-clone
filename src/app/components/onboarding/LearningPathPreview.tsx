import { motion } from 'motion/react';
import { Lock, CheckCircle2, Circle, Sparkles } from 'lucide-react';

interface LearningPathPreviewProps {
  onNext: () => void;
}

const lessons = [
  { id: 1, title: 'Greetings & Basics', status: 'unlocked', progress: 0 },
  { id: 2, title: 'Food & Dining', status: 'unlocked', progress: 0 },
  { id: 3, title: 'Travel Essentials', status: 'unlocked', progress: 0 },
  { id: 4, title: 'Shopping & Numbers', status: 'locked', progress: 0 },
  { id: 5, title: 'Past Tense', status: 'locked', progress: 0 },
  { id: 6, title: 'Hobbies & Interests', status: 'locked', progress: 0 },
];

export default function LearningPathPreview({ onNext }: LearningPathPreviewProps) {
  return (
    <div className="min-h-screen flex flex-col p-6 pt-16 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-[#E6E9F0] mb-2">
          Your Learning Path
        </h1>
        <p className="text-[#9AA3B2]">
          Progress through lessons tailored to your level
        </p>
      </motion.div>

      {/* Path visualization */}
      <div className="flex-1 overflow-y-auto mb-6">
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#00E5FF] via-[#7C5CFF] to-[#2a3347]" />

          {/* Lessons */}
          <div className="space-y-6">
            {lessons.map((lesson, index) => (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
                className="relative"
              >
                {/* Node circle */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 + index * 0.1, type: 'spring' }}
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                      lesson.status === 'unlocked'
                        ? 'bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF]'
                        : 'bg-[#1a2033] border-2 border-[#2a3347]'
                    }`}
                  >
                    {lesson.status === 'completed' ? (
                      <CheckCircle2 className="w-8 h-8 text-[#0E1324]" strokeWidth={2} />
                    ) : lesson.status === 'unlocked' ? (
                      <Circle className="w-8 h-8 text-[#0E1324]" strokeWidth={2} />
                    ) : (
                      <Lock className="w-6 h-6 text-[#9AA3B2]" strokeWidth={2} />
                    )}
                  </motion.div>

                  {/* Glow for unlocked */}
                  {lesson.status === 'unlocked' && index < 3 && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] blur-lg opacity-50"
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 0.7, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: index * 0.3,
                      }}
                    />
                  )}
                </div>

                {/* Lesson card */}
                <motion.div
                  whileHover={lesson.status === 'unlocked' ? { scale: 1.02 } : {}}
                  className={`ml-24 p-5 rounded-2xl backdrop-blur-sm border transition-all ${
                    lesson.status === 'unlocked'
                      ? 'bg-[#1a2033]/60 border-[#00E5FF]/30 hover:border-[#00E5FF]'
                      : 'bg-[#1a2033]/30 border-[#2a3347]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3
                          className={`font-semibold ${
                            lesson.status === 'unlocked' ? 'text-[#E6E9F0]' : 'text-[#9AA3B2]'
                          }`}
                        >
                          {lesson.title}
                        </h3>
                        {lesson.status === 'unlocked' && index === 0 && (
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.5, type: 'spring' }}
                          >
                            <Sparkles className="w-4 h-4 text-[#FFB703]" />
                          </motion.div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span
                          className={`px-2 py-1 rounded-lg ${
                            lesson.status === 'unlocked'
                              ? 'bg-[#00E5FF]/20 text-[#00E5FF]'
                              : 'bg-[#2a3347] text-[#9AA3B2]'
                          }`}
                        >
                          Unit {lesson.id}
                        </span>
                        <span className="text-[#9AA3B2]">
                          {lesson.status === 'locked' ? 'Locked' : 'Ready to start'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Progress bar for unlocked lessons */}
                  {lesson.status === 'unlocked' && (
                    <div className="mt-3 h-1.5 rounded-full bg-[#1a2033]">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF]"
                        initial={{ width: 0 }}
                        animate={{ width: `${lesson.progress}%` }}
                        transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                      />
                    </div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Continue button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onNext}
        className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF] text-[#0E1324] font-bold text-lg shadow-lg shadow-[#00E5FF]/20"
      >
        Continue
      </motion.button>
    </div>
  );
}
