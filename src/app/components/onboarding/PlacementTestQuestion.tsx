import { useState } from 'react';
import { motion } from 'motion/react';
import { Volume2 } from 'lucide-react';

interface PlacementTestQuestionProps {
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answer: string) => void;
}

const questions = [
  {
    question: 'How do you say "Hello" in your target language?',
    options: ['Hola', 'Bonjour', 'Ciao', 'Olá'],
    hasAudio: true,
  },
  {
    question: 'Which word means "Thank you"?',
    options: ['Gracias', 'Merci', 'Danke', 'Grazie'],
    hasAudio: true,
  },
  {
    question: 'Complete: "Yo ___ español"',
    options: ['hablo', 'hablas', 'habla', 'hablan'],
    hasAudio: false,
  },
  {
    question: 'What does "Buenos días" mean?',
    options: ['Good morning', 'Good night', 'Good afternoon', 'Goodbye'],
    hasAudio: true,
  },
  {
    question: 'Choose the correct translation of "I am learning"',
    options: ['Estoy aprendiendo', 'Estás aprendiendo', 'Está aprendiendo', 'Están aprendiendo'],
    hasAudio: false,
  },
];

export default function PlacementTestQuestion({
  questionNumber,
  totalQuestions,
  onAnswer,
}: PlacementTestQuestionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const currentQuestion = questions[questionNumber - 1];

  const handleSelect = (answer: string) => {
    setSelectedAnswer(answer);
    setTimeout(() => {
      onAnswer(answer);
    }, 400);
  };

  const progress = (questionNumber / totalQuestions) * 100;

  return (
    <div className="min-h-screen flex flex-col p-6 pt-16 pb-8">
      {/* Progress indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-[#9AA3B2] text-sm font-medium">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="text-[#00E5FF] text-sm font-medium">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="h-2 rounded-full bg-[#1a2033]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </motion.div>

      {/* Question card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-8 p-8 rounded-3xl bg-gradient-to-br from-[#00E5FF]/10 to-[#7C5CFF]/10 border border-[#00E5FF]/20 backdrop-blur-sm relative overflow-hidden"
      >
        {/* Decorative glow */}
        <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#00E5FF] blur-3xl opacity-20" />

        <div className="relative z-10">
          {currentQuestion.hasAudio && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="mb-4 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] flex items-center justify-center shadow-lg shadow-[#00E5FF]/20"
            >
              <Volume2 className="w-6 h-6 text-[#0E1324]" strokeWidth={2} />
            </motion.button>
          )}

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#E6E9F0] text-2xl font-bold leading-relaxed"
          >
            {currentQuestion.question}
          </motion.h2>
        </div>
      </motion.div>

      {/* Answer options */}
      <div className="flex-1 space-y-3">
        {currentQuestion.options.map((option, index) => (
          <motion.button
            key={option}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelect(option)}
            className={`w-full p-5 rounded-2xl backdrop-blur-sm border-2 transition-all text-left relative overflow-hidden ${
              selectedAnswer === option
                ? 'bg-[#00E5FF]/10 border-[#00E5FF] shadow-lg shadow-[#00E5FF]/20'
                : 'bg-[#1a2033]/40 border-[#2a3347] hover:border-[#00E5FF]/50'
            }`}
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-all ${
                  selectedAnswer === option
                    ? 'bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] text-[#0E1324]'
                    : 'bg-[#1a2033] text-[#9AA3B2]'
                }`}
              >
                {String.fromCharCode(65 + index)}
              </div>
              <span
                className={`text-lg font-medium ${
                  selectedAnswer === option ? 'text-[#E6E9F0]' : 'text-[#9AA3B2]'
                }`}
              >
                {option}
              </span>
            </div>

            {selectedAnswer === option && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00E5FF]/20 to-[#7C5CFF]/20 -z-10 blur-xl"
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Skip button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={() => onAnswer('skipped')}
        className="mt-6 w-full py-4 rounded-2xl bg-transparent border-2 border-[#2a3347] text-[#9AA3B2] font-medium hover:border-[#00E5FF]/50 hover:text-[#E6E9F0] transition-all"
      >
        Skip Question
      </motion.button>
    </div>
  );
}
