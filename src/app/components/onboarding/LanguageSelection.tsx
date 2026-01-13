import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Check } from 'lucide-react';

interface LanguageSelectionProps {
  onSelect: (language: string) => void;
}

const languages = [
  { code: 'es', name: 'Spanish', nativeName: 'Español', learners: '32M' },
  { code: 'fr', name: 'French', nativeName: 'Français', learners: '24M' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', learners: '18M' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', learners: '12M' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', learners: '15M' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', learners: '21M' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', learners: '16M' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', learners: '19M' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', learners: '10M' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', learners: '11M' },
];

export default function LanguageSelection({ onSelect }: LanguageSelectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');

  const filteredLanguages = languages.filter(
    (lang) =>
      lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.nativeName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (language: string) => {
    setSelectedLanguage(language);
    setTimeout(() => {
      onSelect(language);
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
          Choose a language
        </h1>
        <p className="text-[#9AA3B2]">
          Select the language you want to learn
        </p>
      </motion.div>

      {/* Search bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative mb-6"
      >
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#9AA3B2]" />
        <input
          type="text"
          placeholder="Search languages..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#1a2033]/60 backdrop-blur-sm border border-[#2a3347] text-[#E6E9F0] placeholder-[#9AA3B2] focus:outline-none focus:border-[#00E5FF] transition-colors"
        />
      </motion.div>

      {/* Language grid */}
      <div className="flex-1 overflow-y-auto">
        <div className="grid gap-3 pb-6">
          {filteredLanguages.map((language, index) => (
            <motion.button
              key={language.code}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(language.name)}
              className={`relative p-5 rounded-2xl backdrop-blur-sm border-2 transition-all text-left ${
                selectedLanguage === language.name
                  ? 'bg-[#00E5FF]/10 border-[#00E5FF] shadow-lg shadow-[#00E5FF]/20'
                  : 'bg-[#1a2033]/40 border-[#2a3347] hover:border-[#00E5FF]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{getFlagEmoji(language.code)}</span>
                    <div>
                      <h3 className="text-[#E6E9F0] font-semibold text-lg">
                        {language.name}
                      </h3>
                      <p className="text-[#9AA3B2] text-sm">
                        {language.nativeName}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#9AA3B2] text-sm">
                    {language.learners} learners
                  </span>
                  {selectedLanguage === language.name && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 rounded-full bg-[#00E5FF] flex items-center justify-center"
                    >
                      <Check className="w-4 h-4 text-[#0E1324]" strokeWidth={3} />
                    </motion.div>
                  )}
                </div>
              </div>

              {selectedLanguage === language.name && (
                <motion.div
                  layoutId="language-glow"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00E5FF]/20 to-[#7C5CFF]/20 -z-10 blur-xl"
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

function getFlagEmoji(code: string): string {
  const flags: { [key: string]: string } = {
    es: '🇪🇸',
    fr: '🇫🇷',
    de: '🇩🇪',
    it: '🇮🇹',
    pt: '🇧🇷',
    ja: '🇯🇵',
    ko: '🇰🇷',
    zh: '🇨🇳',
    ru: '🇷🇺',
    ar: '🇸🇦',
  };
  return flags[code] || '🌍';
}
