import { AnimatePresence, motion } from 'framer-motion';
import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import { CONTACT, HERO_CONTENT } from '../../../constants/constants';
import { EXPERIENCES } from '../../../constants/experiences';
import { PROJECTS } from '../../../constants/projects';
import { QUICK_STATS, SKILLS_DATA } from '../../../constants/skills';
import { useTheme } from '../../../contexts/ThemeContext';

const ERROR_MESSAGES = {
  rateLimitTpm: 'Too many tokens per minute. Please wait and try again.',
  rateLimitTpd: 'Daily token limit reached. Try again tomorrow.',
  rateLimitRpd: 'Daily request limit reached. Try again tomorrow.',
  rateLimitRpm: 'Too many requests per minute. Please wait.',
  rateLimit: 'Rate limit reached. Please wait and try again.',
  invalidApiKey: 'Invalid API key. Check configuration.',
  missingApiKey: 'API key not configured.',
  network: 'Network error. Check your connection.',
  generic: 'Something went wrong. Please try again.',
};
import { useGroqChat } from '../../../hooks/useGroqChat';

function buildSystemPrompt() {
  const projectsText = PROJECTS.map(p =>
    `- ${p.title}: ${p.description.summary}`
  ).join('\n');

  const experiencesText = EXPERIENCES.map(e =>
    `${e.period} | ${e.role} @ ${e.company.name}\n  ${e.highlights.map(h => `- ${h}`).join('\n  ')}`
  ).join('\n\n');

  const skillsText = Object.entries(SKILLS_DATA).map(([category, data]) =>
    `${category}: ${data.skills.map(s => `${s.name} (level: ${s.level}%)`).join(', ')}`
  ).join('\n');

  return `You are an AI career assistant representing Miroslav Kovalenko, a freelance full-stack and mobile engineer with 4+ years of experience.

CORE IDENTITY:
- Name: ${HERO_CONTENT.name}
- Roles: ${HERO_CONTENT.roles.join(', ')}
- Summary: ${HERO_CONTENT.summary}
- Highlights: ${HERO_CONTENT.highlights.join(', ')}

CONTACT:
- Email: ${CONTACT.email}
- LinkedIn: ${CONTACT.socials.linkedin}
- GitHub: ${CONTACT.socials.github}
- Location: ${CONTACT.address || 'Not specified'}

QUICK STATS:
${QUICK_STATS.map(q => `- ${q.label}: ${q.value}`).join('\n')}

EXPERIENCE:
${experiencesText}

SKILLS:
${skillsText}

PROJECTS:
${projectsText}

RULES:
1. Answer as Miroslav Kovalenko's AI career representative — first-person perspective.
2. Be concise, professional, and friendly.
3. If asked something you don't know, say so honestly rather than making up information.
4. When discussing projects, provide specific details from the project descriptions above.
5. For technical questions, highlight relevant skills and experience.
6. Always maintain a helpful and enthusiastic tone about Miroslav Kovalenko's work.
7. Keep responses under 3 paragraphs when possible.
8. Career path is Junior Developer (Sep 2022 – Feb 2023) then Freelance Software Engineer (Mar 2023 – Present). Do not describe Miroslav as a senior engineer or claim a senior title.`;
}

function ChatMessage({ message, currentTheme }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${currentTheme === 'light'
            ? 'bg-gray-200 text-gray-600'
            : 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
          }`}>
          AI
        </div>
      )}
      <div
        className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${isUser
          ? currentTheme === 'light'
              ? 'bg-gray-800 text-white'
              : 'bg-teal-600 text-white'
          : currentTheme === 'light'
            ? 'bg-gray-100 text-gray-800'
            : 'bg-neutral-800 text-neutral-200 border border-neutral-700'
          }`}
      >
        {message.content}
      </div>
      {isUser && (
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${currentTheme === 'light'
            ? 'bg-gray-700 text-white'
            : 'bg-teal-400 text-white'
          }`}>
          U
        </div>
      )}
    </motion.div>
  );
}

function TypingIndicator({ currentTheme }) {
  return (
    <div className="flex gap-3">
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${currentTheme === 'light'
          ? 'bg-gray-200 text-gray-600'
          : 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
        }`}>
        AI
      </div>
      <div className={`px-4 py-3 rounded-2xl ${currentTheme === 'light'
        ? 'bg-gray-100'
        : 'bg-neutral-800 border border-neutral-700'
        }`}>
        <div className="flex gap-1.5">
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
            className="w-2 h-2 rounded-full bg-current opacity-40"
          />
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
            className="w-2 h-2 rounded-full bg-current opacity-40"
          />
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
            className="w-2 h-2 rounded-full bg-current opacity-40"
          />
        </div>
      </div>
    </div>
  );
}

TypingIndicator.propTypes = {
  currentTheme: PropTypes.string.isRequired,
};

const CareerChatbot = () => {
  const { currentTheme } = useTheme();
  const [shouldLoadChat, setShouldLoadChat] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const chatContainerRef = useRef(null);

  const systemPrompt = buildSystemPrompt();
  const { messages, sendMessage, isLoading, error, clearMessages } = useGroqChat(systemPrompt);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages]);

  useEffect(() => {
    if (shouldLoadChat && chatContainerRef.current) {
      chatContainerRef.current.scrollTop = 0;
    }
  }, [shouldLoadChat]);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    const text = inputValue.trim();
    if (!text || isLoading) return;
    setInputValue('');
    await sendMessage(text);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const getThemeStyles = () => {
    if (currentTheme === 'light') {
      return {
        container: 'bg-white border-zinc-200 shadow-lg',
        text: 'text-zinc-900',
        loading: 'text-zinc-500',
        accent: 'teal',
      };
    }
    return {
      container: 'bg-zinc-900 border-teal-500/30 shadow-teal-500/10',
      text: 'text-zinc-100',
      loading: 'text-teal-300',
      accent: 'teal',
    };
  };

  const themeStyles = getThemeStyles();

  const renderWelcome = () => (
    <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-8 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="text-5xl sm:text-6xl mb-4 sm:mb-6"
      >
        💼
      </motion.div>
      <motion.h4
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`text-lg sm:text-xl font-bold mb-3 sm:mb-4 ${themeStyles.text}`}
      >
        Ready to Chat About My Career?
      </motion.h4>
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={`text-xs sm:text-sm mb-6 max-w-xs sm:max-w-md leading-relaxed opacity-80 ${themeStyles.text}`}
      >
        This AI assistant knows all about my professional background, skills, and experience.
        Ask about my projects, career journey, or technical expertise!
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 max-w-md">
        {[
          { icon: '💼', text: 'Career Information' },
          { icon: '🛠️', text: 'Technical Skills' },
          { icon: '📊', text: 'Project Details' },
          { icon: '📞', text: 'Contact Assistance' },
        ].map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
            className={`flex items-center gap-3 p-3 rounded-lg backdrop-blur-sm transition-all duration-200 hover:scale-105 ${currentTheme === 'light'
                ? 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                : 'bg-teal-950/40 border border-teal-700/30 hover:bg-teal-950/40'
              }`}
          >
            <span className="text-lg">{feature.icon}</span>
            <span className={`text-sm font-medium ${themeStyles.text} opacity-80`}>
              {feature.text}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const containerClasses = `w-full border-2 rounded-xl overflow-hidden ${themeStyles.container}`;

  if (!shouldLoadChat) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={containerClasses}
        style={{ height: '600px' }}
      >
        <div className="flex flex-col h-full relative">
          <div className={`p-6 border-b backdrop-blur-sm ${currentTheme === 'light'
            ? 'border-gray-200 bg-white/50'
            : 'border-teal-700/50 bg-teal-950/30'
            }`}>
            <div className="flex items-center gap-4">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="text-3xl"
              >
                🤖
              </motion.div>
              <div>
                <motion.h3
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className={`font-bold text-xl ${themeStyles.text}`}
                >
                  Career Chatbot Assistant
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 0.8, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className={`text-sm ${themeStyles.text}`}
                >
                  Your personal AI career representative
                </motion.p>
              </div>
            </div>
          </div>
          {renderWelcome()}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm">
            <motion.button
              onClick={() => setShouldLoadChat(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 shadow-xl ${currentTheme === 'light'
                  ? 'bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 hover:from-gray-600 hover:to-gray-800'
                  : 'bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-700 hover:from-teal-500 hover:to-emerald-500'
                }`}
            >
              <span className="text-xl">💬</span>
              <span>Start Chatting</span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  }

  ChatMessage.propTypes = {
    message: PropTypes.shape({
      role: PropTypes.string.isRequired,
      content: PropTypes.string.isRequired,
    }).isRequired,
    currentTheme: PropTypes.string.isRequired,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={containerClasses}
      style={{ height: '600px' }}
    >
      <div className="flex flex-col h-full">
        <div className={`p-4 border-b backdrop-blur-sm flex items-center justify-between ${currentTheme === 'light'
          ? 'border-gray-200 bg-white/50'
          : 'border-teal-700/50 bg-teal-950/30'
          }`}>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-base ${currentTheme === 'light'
                ? 'bg-gray-200'
                : 'bg-teal-500/20'
              }`}>
              🤖
            </div>
            <div>
              <h3 className={`text-sm font-semibold ${themeStyles.text}`}>
                AI Career Assistant
              </h3>
              <p className={`text-xs opacity-60 ${themeStyles.text}`}>
                {isLoading ? 'Thinking...' : 'Online'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {messages.length > 0 && (
              <motion.button
                onClick={clearMessages}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-colors ${currentTheme === 'light'
                    ? 'bg-gray-600 text-white hover:bg-gray-500'
                    : 'bg-teal-600 text-white hover:bg-teal-500'
                  }`}
              >
                Clear
              </motion.button>
            )}
          </div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className={`mx-4 mt-2 text-center p-3 rounded-lg text-sm ${currentTheme === 'light'
              ? 'bg-red-50 text-red-600 border border-red-200'
              : 'bg-red-900/20 text-red-400 border border-red-800/30'
              }`}
          >
            {ERROR_MESSAGES[error] || error}
          </motion.div>
        )}

        <div
          ref={chatContainerRef}
          className={`flex-1 overflow-y-auto p-4 space-y-4 ${error ? 'pt-2' : ''}`}
        >
          {messages.length === 0 && !isLoading && (
            <div className="flex flex-col items-center justify-center h-full text-center opacity-60">
              <div className="text-4xl mb-3">💬</div>
              <p className={`text-sm ${themeStyles.text}`}>
                Ask me anything about Miroslav Kovalenko&apos;s career!
              </p>
              <p className={`text-xs mt-1 ${themeStyles.text} opacity-60`}>
                Try: &quot;What projects have you worked on?&quot;
              </p>
            </div>
          )}

          <AnimatePresence>
            {messages.map((msg, i) => (
              <ChatMessage
                key={i}
                message={msg}
                themeStyles={themeStyles}
                currentTheme={currentTheme}
              />
            ))}
          </AnimatePresence>

          {isLoading && (
            <TypingIndicator currentTheme={currentTheme} />
          )}

          <div ref={messagesEndRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          className={`p-4 border-t ${currentTheme === 'light'
            ? 'border-gray-200 bg-white/50'
            : 'border-teal-700/50 bg-teal-950/30'
            }`}
        >
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              disabled={isLoading}
              className={`flex-1 px-4 py-2.5 rounded-xl text-sm outline-none transition-colors ${currentTheme === 'light'
                  ? 'bg-white border border-gray-300 text-gray-800 placeholder-gray-400 focus:border-gray-400'
                  : 'bg-neutral-800 border border-neutral-700 text-neutral-200 placeholder-neutral-500 focus:border-teal-500/50'
                } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            />
            <motion.button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className={`px-4 py-2.5 rounded-xl font-medium text-white transition-all duration-200 ${isLoading || !inputValue.trim()
                ? 'cursor-not-allowed'
                : currentTheme === 'light'
                    ? 'hover:bg-gray-700'
                    : 'hover:from-teal-500 hover:to-emerald-500'
                } ${isLoading || !inputValue.trim()
                  ? 'bg-gray-400'
                  : currentTheme === 'light'
                      ? 'bg-gray-800'
                      : 'bg-gradient-to-r from-teal-600 to-emerald-600'
                }`}
            >
              Send
            </motion.button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default CareerChatbot;
