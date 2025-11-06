
import React, { useRef, useEffect } from 'react';
import { Message as MessageType } from '../types';
import { Message } from './Message';
import { ChatInput } from './ChatInput';
import { SparklesIcon } from './icons/SparklesIcon';

interface ChatWindowProps {
  messages: MessageType[];
  isAwaitingResponse: boolean;
  error: string | null;
  onSendMessage: (text: string) => void;
  isListening: boolean;
  isVoiceAvailable: boolean;
  voiceError: string | null;
  onVoiceClick: () => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  isAwaitingResponse,
  error,
  onSendMessage,
  isListening,
  isVoiceAvailable,
  voiceError,
  onVoiceClick,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isAwaitingResponse]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {messages.map((msg, index) => (
          <Message key={index} message={msg} />
        ))}
        {isAwaitingResponse && (
          <div className="flex items-start gap-3 justify-start">
             <div className="w-8 h-8 rounded-full bg-cyan-500 flex-shrink-0 flex items-center justify-center ring-2 ring-cyan-500/50">
               <SparklesIcon className="w-5 h-5 text-gray-900" />
            </div>
            <div className="bg-gray-700/60 rounded-lg p-3 max-w-lg">
              <div className="animate-pulse flex space-x-2">
                <div className="rounded-full bg-gray-500 h-2 w-2"></div>
                <div className="rounded-full bg-gray-500 h-2 w-2"></div>
                <div className="rounded-full bg-gray-500 h-2 w-2"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 sm:p-6 border-t border-gray-700/50">
        {error && <p className="text-red-400 text-sm text-center mb-2">{error}</p>}
        {voiceError && <p className="text-red-400 text-sm text-center mb-2">{voiceError}</p>}
        <ChatInput
          onSendMessage={onSendMessage}
          isSending={isAwaitingResponse}
          isListening={isListening}
          isVoiceAvailable={isVoiceAvailable}
          onVoiceClick={onVoiceClick}
        />
      </div>
    </div>
  );
};
