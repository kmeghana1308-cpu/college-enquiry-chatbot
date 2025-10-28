import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { College, Theme, User, Message } from '../types';
import { TOP_COLLEGES } from '../constants';
import { ProfileDropdown } from './ProfileDropdown';
import { LogoIcon } from './icons/LogoIcon';
import MessageBubble from './MessageBubble';
import { SendIcon } from './icons/SendIcon';
import { getBotResponse } from '../services/geminiService';

interface HomePageProps {
  user: User;
  theme: Theme;
  onLogout: () => void;
  toggleTheme: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ user, theme, onLogout, toggleTheme }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: `Hello ${user.name}! I'm the college enquiry bot. You can ask me to find suitable colleges based on your rank, course, and caste. For example: "My rank is 20000, I want CSE, and I belong to the BC-A caste."`, sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = useCallback(async (text: string) => {
    if (text.trim() === '') return;

    const userMessage: Message = {
      id: Date.now(),
      text,
      sender: 'user',
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue('');
    setIsTyping(true);

    try {
      // Pass the entire list of colleges for context
      const botResponseText = await getBotResponse(newMessages, TOP_COLLEGES);
      const botMessage: Message = {
        id: Date.now() + 1,
        text: botResponseText,
        sender: 'bot',
      };
      setMessages(prevMessages => [...prevMessages, botMessage]);
    } catch (error) {
      console.error("Failed to get bot response:", error);
      const errorMessage: Message = {
        id: Date.now() + 1,
        text: "I'm having trouble connecting right now. Please try again later.",
        sender: 'bot',
      };
      setMessages(prevMessages => [...prevMessages, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  }, [messages]);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };
  
  const initiateCollegeChat = (college: College) => {
    const prompt = `Tell me more about ${college.name}.`;
    handleSendMessage(prompt);
    chatContainerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredColleges = useMemo(() => {
    return TOP_COLLEGES.filter(college =>
      college.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 shadow-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <LogoIcon className="w-10 h-10 text-primary-DEFAULT" />
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">College Enquiry Portal</h1>
        </div>
        <ProfileDropdown user={user} onLogout={onLogout} theme={theme} toggleTheme={toggleTheme} />
      </header>
      <main className="p-4 md:p-8">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Welcome, {user.name}!
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          Explore top colleges and get your questions answered by our AI assistant.
        </p>

        <div className="mb-8">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder=" Search for a college..."
            className="w-full max-w-2xl mx-auto block px-6 py-4 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT transition shadow-sm font-sans"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {filteredColleges.map((college) => (
            <div key={college.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-transform hover:scale-105 duration-300 flex flex-col">
              <div className="p-6 flex-grow">
                <div className="flex items-center mb-4">
                  <college.logo className="w-12 h-12 mr-4 text-primary-DEFAULT" />
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{college.name}</h3>
                    {college.nirfRank && (
                       <span className="text-sm font-medium bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-0.5 rounded-md">
                        NIRF Rank: {college.nirfRank}
                       </span>
                    )}
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 h-24 overflow-hidden">
                  {college.description}
                </p>
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">Popular Courses:</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {college.courses.slice(0, 3).map((course) => (
                    <span key={course} className="bg-primary-light/20 text-primary-dark dark:bg-primary-dark/30 dark:text-primary-light text-sm font-medium px-2.5 py-0.5 rounded-full">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-6 pt-0">
                <button
                  onClick={() => initiateCollegeChat(college)}
                  className="w-full px-6 py-3 bg-primary-DEFAULT text-white font-semibold rounded-lg shadow-md hover:bg-primary-light transition-colors duration-300"
                >
                  Ask About {college.name}
                </button>
              </div>
            </div>
          ))}
           {filteredColleges.length === 0 && (
                <p className="text-center text-gray-500 dark:text-gray-400 md:col-span-2 lg:col-span-2">No colleges found matching your search.</p>
           )}
        </div>

        {/* --- Embedded Chat Window --- */}
        <div ref={chatContainerRef} className="mt-12 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6">AI Enquiry Chatbot</h2>
            <div className="flex flex-col h-[60vh] bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-700">
                <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
                    {messages.map((msg) => (
                    <MessageBubble key={msg.id} message={msg} />
                    ))}
                    {isTyping && (
                    <div className="flex items-center space-x-2">
                        <div className="w-12 h-12 rounded-full flex-shrink-0 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                        <span className="text-xl">🤖</span>
                        </div>
                        <div className="flex items-center space-x-1 p-3 rounded-lg bg-bot-bg-light dark:bg-bot-bg-dark">
                            <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                        </div>
                    </div>
                    )}
                    <div ref={chatEndRef} />
                </main>
                <footer className="p-4 bg-white dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700 rounded-b-lg">
                    <form onSubmit={handleFormSubmit} className="flex items-center space-x-3">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT transition"
                        autoComplete="off"
                        disabled={isTyping}
                    />
                    <button
                        type="submit"
                        disabled={isTyping || inputValue.trim() === ''}
                        className="w-12 h-12 flex-shrink-0 bg-primary-DEFAULT text-white rounded-full flex items-center justify-center hover:bg-primary-light disabled:bg-primary-dark disabled:cursor-not-allowed transition-colors"
                        aria-label="Send message"
                    >
                        <SendIcon className="w-6 h-6" />
                    </button>
                    </form>
                </footer>
            </div>
        </div>

      </main>
    </div>
  );
};

export default HomePage;