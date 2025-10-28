
import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  const containerClasses = isUser ? 'flex justify-end' : 'flex justify-start';
  const bubbleClasses = isUser
    ? 'bg-user-bg-light dark:bg-user-bg-dark text-white'
    : 'bg-bot-bg-light dark:bg-bot-bg-dark text-gray-800 dark:text-gray-200';
  const avatarClasses = 'w-12 h-12 rounded-full flex-shrink-0 bg-gray-200 dark:bg-gray-700 flex items-center justify-center';

  return (
    <div className={`${containerClasses} items-end space-x-3`}>
      {!isUser && (
        <div className={avatarClasses}>
          <span className="text-xl">🤖</span>
        </div>
      )}
      <div className={`max-w-md lg:max-w-2xl px-4 py-3 rounded-2xl shadow-md ${bubbleClasses}`}>
        <p className="text-base whitespace-pre-wrap">{message.text}</p>
      </div>
       {isUser && (
        <div className={avatarClasses}>
          <span className="text-xl">🧑</span>
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
