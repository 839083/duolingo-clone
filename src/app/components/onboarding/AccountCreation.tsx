import { motion } from 'motion/react';
import { Mail, Facebook, Apple, ArrowRight } from 'lucide-react';

interface AccountCreationProps {
  onNext: () => void;
}

export default function AccountCreation({ onNext }: AccountCreationProps) {
  return (
    <div className="min-h-screen flex flex-col p-6 pt-16 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-[#E6E9F0] mb-2">
          Create your account
        </h1>
        <p className="text-[#9AA3B2]">
          Save your progress and learn across all your devices
        </p>
      </motion.div>

      {/* Benefits cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8 p-6 rounded-3xl bg-gradient-to-br from-[#00E5FF]/10 to-[#7C5CFF]/10 border border-[#00E5FF]/20 backdrop-blur-sm"
      >
        <h3 className="text-[#E6E9F0] font-semibold mb-4 flex items-center gap-2">
          <span className="text-xl">✨</span>
          Free account includes:
        </h3>
        <div className="space-y-3">
          {[
            'Unlimited lessons across all devices',
            'Track your progress & streaks',
            'Personalized learning experience',
            'Unlock achievements & rewards',
          ].map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              className="flex items-start gap-3"
            >
              <div className="w-5 h-5 mt-0.5 rounded-full bg-[#2EF2B1] flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-3 h-3 text-[#0E1324]"
                  fill="none"
                  strokeWidth={3}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-[#E6E9F0] text-sm">{benefit}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Social login buttons */}
      <div className="flex-1 space-y-3 mb-6">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          className="w-full p-5 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF] text-[#0E1324] font-semibold text-lg shadow-lg shadow-[#00E5FF]/20 flex items-center justify-center gap-3 group relative overflow-hidden"
        >
          <motion.div className="absolute inset-0 bg-gradient-to-r from-[#7C5CFF] to-[#00E5FF] opacity-0 group-hover:opacity-100 transition-opacity" />
          <Mail className="w-5 h-5 relative z-10" strokeWidth={2} />
          <span className="relative z-10">Continue with Email</span>
        </motion.button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#2a3347]"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 bg-[#0E1324] text-[#9AA3B2] text-sm">or</span>
          </div>
        </div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          className="w-full p-5 rounded-2xl bg-[#1a2033]/60 backdrop-blur-sm border-2 border-[#2a3347] text-[#E6E9F0] font-semibold hover:border-[#3b5998] transition-all flex items-center justify-center gap-3"
        >
          <div className="w-5 h-5 bg-[#3b5998] rounded flex items-center justify-center">
            <Facebook className="w-4 h-4 text-white" fill="white" strokeWidth={0} />
          </div>
          Continue with Facebook
        </motion.button>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          className="w-full p-5 rounded-2xl bg-[#1a2033]/60 backdrop-blur-sm border-2 border-[#2a3347] text-[#E6E9F0] font-semibold hover:border-white transition-all flex items-center justify-center gap-3"
        >
          <Apple className="w-5 h-5" strokeWidth={2} fill="currentColor" />
          Continue with Apple
        </motion.button>
      </div>

      {/* Skip option */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onNext}
        className="w-full py-4 rounded-2xl bg-transparent border-2 border-[#2a3347] text-[#9AA3B2] font-medium hover:border-[#00E5FF]/50 hover:text-[#E6E9F0] transition-all flex items-center justify-center gap-2 group"
      >
        Skip for now
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
      </motion.button>

      {/* Privacy note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-6 text-center text-[#9AA3B2] text-xs max-w-sm mx-auto"
      >
        By continuing, you agree to our Terms of Service and Privacy Policy
      </motion.p>
    </div>
  );
}
