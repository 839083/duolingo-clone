import { motion } from 'motion/react';
import { Bell, BellOff, Clock, Sparkles } from 'lucide-react';

interface NotificationPermissionProps {
  onNext: () => void;
}

export default function NotificationPermission({ onNext }: NotificationPermissionProps) {
  const handleAllow = () => {
    // In a real app, this would request notification permission
    onNext();
  };

  const handleSkip = () => {
    onNext();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Bell icon with animation */}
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
        {/* Ringing animation */}
        <motion.div
          className="absolute inset-0 rounded-full bg-[#00E5FF] blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          animate={{
            rotate: [0, -15, 15, -15, 15, 0],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            repeatDelay: 2,
            ease: 'easeInOut',
          }}
          className="relative"
        >
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7C5CFF] p-[3px]">
            <div className="w-full h-full rounded-full bg-[#0E1324] flex items-center justify-center">
              <Bell className="w-14 h-14 text-[#00E5FF]" strokeWidth={2} />
            </div>
          </div>
        </motion.div>

        {/* Notification dots */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-2 right-2 w-3 h-3 rounded-full bg-[#2EF2B1]"
            animate={{
              scale: [1, 1.5, 0],
              opacity: [1, 0.5, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'easeOut',
            }}
          />
        ))}
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl font-bold text-[#E6E9F0] mb-2">
          Stay on track
        </h1>
        <p className="text-[#9AA3B2] text-lg max-w-sm">
          Get friendly reminders to practice and maintain your streak
        </p>
      </motion.div>

      {/* Benefits */}
      <div className="w-full max-w-md space-y-3 mb-8">
        {[
          {
            icon: Clock,
            title: 'Daily practice reminders',
            description: "We'll remind you at your preferred time",
            color: '#00E5FF',
          },
          {
            icon: Sparkles,
            title: 'Streak protection',
            description: "Don't lose your streak accidentally",
            color: '#FFB703',
          },
          {
            icon: Bell,
            title: 'Achievement alerts',
            description: 'Celebrate your milestones',
            color: '#2EF2B1',
          },
        ].map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="flex items-center gap-4 p-5 rounded-2xl bg-[#1a2033]/60 backdrop-blur-sm border border-[#2a3347]"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${benefit.color}20` }}
            >
              <benefit.icon className="w-6 h-6" style={{ color: benefit.color }} strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h3 className="text-[#E6E9F0] font-semibold mb-1">{benefit.title}</h3>
              <p className="text-[#9AA3B2] text-sm">{benefit.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Privacy note */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="w-full max-w-md mb-8 p-4 rounded-2xl bg-[#1a2033]/40 border border-[#2a3347]"
      >
        <p className="text-[#9AA3B2] text-sm text-center">
          🔒 Your privacy matters. You can customize or turn off notifications anytime in settings.
        </p>
      </motion.div>

      {/* Action buttons */}
      <div className="w-full max-w-md space-y-3">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAllow}
          className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF] text-[#0E1324] font-bold text-lg shadow-lg shadow-[#00E5FF]/20 relative overflow-hidden group"
        >
          <motion.div className="absolute inset-0 bg-gradient-to-r from-[#7C5CFF] to-[#00E5FF] opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative z-10 flex items-center justify-center gap-2">
            <Bell className="w-5 h-5" strokeWidth={2} />
            Enable Notifications
          </span>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSkip}
          className="w-full py-4 rounded-2xl bg-transparent border-2 border-[#2a3347] text-[#9AA3B2] font-medium hover:border-[#00E5FF]/50 hover:text-[#E6E9F0] transition-all flex items-center justify-center gap-2"
        >
          <BellOff className="w-5 h-5" strokeWidth={2} />
          Maybe Later
        </motion.button>
      </div>
    </div>
  );
}
