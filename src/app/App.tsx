import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SplashScreen from '@/app/components/onboarding/SplashScreen';
import WelcomeScreen from '@/app/components/onboarding/WelcomeScreen';
import LanguageSelection from '@/app/components/onboarding/LanguageSelection';
import MotivationSelection from '@/app/components/onboarding/MotivationSelection';
import GoalSetting from '@/app/components/onboarding/GoalSetting';
import ExperienceLevel from '@/app/components/onboarding/ExperienceLevel';
import PlacementTestIntro from '@/app/components/onboarding/PlacementTestIntro';
import PlacementTestQuestion from '@/app/components/onboarding/PlacementTestQuestion';
import TestCompletion from '@/app/components/onboarding/TestCompletion';
import LevelResult from '@/app/components/onboarding/LevelResult';
import LearningPathPreview from '@/app/components/onboarding/LearningPathPreview';
import StreakExplanation from '@/app/components/onboarding/StreakExplanation';
import XPRewards from '@/app/components/onboarding/XPRewards';
import NotificationPermission from '@/app/components/onboarding/NotificationPermission';
import AccountCreation from '@/app/components/onboarding/AccountCreation';
import StartLearning from '@/app/components/onboarding/StartLearning';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedMotivation, setSelectedMotivation] = useState('');
  const [dailyGoal, setDailyGoal] = useState(10);
  const [experienceLevel, setExperienceLevel] = useState('');
  const [testAnswers, setTestAnswers] = useState<string[]>([]);

  const totalScreens = 20;
  const progress = (currentScreen / (totalScreens - 1)) * 100;

  const nextScreen = () => {
    if (currentScreen < totalScreens - 1) {
      setCurrentScreen(currentScreen + 1);
    }
  };

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    nextScreen();
  };

  const handleMotivationSelect = (motivation: string) => {
    setSelectedMotivation(motivation);
    nextScreen();
  };

  const handleGoalSet = (goal: number) => {
    setDailyGoal(goal);
    nextScreen();
  };

  const handleExperienceSelect = (level: string) => {
    setExperienceLevel(level);
    nextScreen();
  };

  const handleTestAnswer = (answer: string) => {
    setTestAnswers([...testAnswers, answer]);
    nextScreen();
  };

  const renderScreen = () => {
    const screenProps = {
      onNext: nextScreen,
    };

    switch (currentScreen) {
      case 0:
        return <SplashScreen onComplete={nextScreen} />;
      case 1:
        return <WelcomeScreen {...screenProps} />;
      case 2:
        return <LanguageSelection onSelect={handleLanguageSelect} />;
      case 3:
        return <MotivationSelection onSelect={handleMotivationSelect} />;
      case 4:
        return <GoalSetting onSet={handleGoalSet} initialGoal={dailyGoal} />;
      case 5:
        return <ExperienceLevel onSelect={handleExperienceSelect} />;
      case 6:
        return <PlacementTestIntro {...screenProps} />;
      case 7:
        return <PlacementTestQuestion questionNumber={1} totalQuestions={5} onAnswer={handleTestAnswer} />;
      case 8:
        return <PlacementTestQuestion questionNumber={2} totalQuestions={5} onAnswer={handleTestAnswer} />;
      case 9:
        return <PlacementTestQuestion questionNumber={3} totalQuestions={5} onAnswer={handleTestAnswer} />;
      case 10:
        return <PlacementTestQuestion questionNumber={4} totalQuestions={5} onAnswer={handleTestAnswer} />;
      case 11:
        return <PlacementTestQuestion questionNumber={5} totalQuestions={5} onAnswer={handleTestAnswer} />;
      case 12:
        return <TestCompletion {...screenProps} />;
      case 13:
        return <LevelResult level="Intermediate" {...screenProps} />;
      case 14:
        return <LearningPathPreview {...screenProps} />;
      case 15:
        return <StreakExplanation {...screenProps} />;
      case 16:
        return <XPRewards {...screenProps} />;
      case 17:
        return <NotificationPermission {...screenProps} />;
      case 18:
        return <AccountCreation {...screenProps} />;
      case 19:
        return <StartLearning language={selectedLanguage} />;
      default:
        return <SplashScreen onComplete={nextScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0E1324] flex items-center justify-center p-4">
      <div className="w-full max-w-md relative">
        {/* Progress Bar - Hidden on splash screen */}
        {currentScreen > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-0 left-0 right-0 z-50"
          >
            <div className="h-1 bg-[#1a2033]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#00E5FF] to-[#7C5CFF]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        )}

        {/* Screen Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
