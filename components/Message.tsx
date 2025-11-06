import React from 'react';
import { Message as MessageType } from '../types';
import { UserIcon } from './icons/UserIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { GlobeAltIcon } from './icons/GlobeAltIcon';

// Basic markdown-to-HTML converter
const renderMarkdown = (text: string) => {
  // Basic bold, italic, and code block support
  let html = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/```([\s\S]*?)```/g, '<pre class="bg-gray-900 p-3 rounded-md my-2 text-sm text-white overflow-x-auto"><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="bg-gray-900/80 text-cyan-400 px-1.5 py-0.5 rounded-md">$1</code>')
    .replace(/\n/g, '<br />');
    
  return { __html: html };
};

// FIX: Defined MessageProps interface to type the props for the Message component.
interface MessageProps {
  message: MessageType;
}

export const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.author === 'user';
  const hasSources = !isUser && message.sources && message.sources.length > 0;

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-cyan-500 flex-shrink-0 flex items-center justify-center ring-2 ring-cyan-500/50">
          <SparklesIcon className="w-5 h-5 text-gray-900" />
        </div>
      )}
      <div
        className={`rounded-lg p-3 max-w-lg text-white ${
          isUser
            ? 'bg-blue-600'
            : 'bg-gray-700/60'
        }`}
      >
        <div className="prose prose-invert prose-sm" dangerouslySetInnerHTML={renderMarkdown(message.text)} />
        {hasSources && (
          <div className="mt-3 pt-3 border-t border-gray-600/50">
            <h4 className="text-xs font-semibold text-gray-400 mb-2">Sources</h4>
            <ul className="space-y-1.5">
              {message.sources?.map((source, index) => (
                <li key={index} className="flex items-center gap-2">
                  <GlobeAltIcon className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <a
                    href={source.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 text-xs truncate hover:underline"
                    title={source.uri}
                  >
                    {source.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-gray-600 flex-shrink-0 flex items-center justify-center">
          <UserIcon className="w-5 h-5 text-gray-300" />
        </div>
      )}
    </div>
  );
};