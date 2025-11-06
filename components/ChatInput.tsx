
import React, { useState } from 'react';
import { SendIcon } from './icons/SendIcon';
import { MicIcon } from './icons/MicIcon';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  isSending: boolean;
  isListening: boolean;
  isVoiceAvailable: boolean;
  onVoiceClick: () => void;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  isSending,
  isListening,
  isVoiceAvailable,
  onVoiceClick
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isSending) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 sm:gap-4">
       <div className="hidden lg:block">
        <button
          type="button"
          onClick={onVoiceClick}
          disabled={!isVoiceAvailable || isSending}
          className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-colors duration-200 ${
            isListening ? 'bg-red-500' : 'bg-gray-600 hover:bg-gray-500'
          } disabled:bg-gray-700 disabled:cursor-not-allowed`}
          aria-label={isListening ? 'Stop listening' : 'Start voice input'}
        >
          <MicIcon className="w-6 h-6 text-white" />
          {isListening && (
            <span className="absolute flex h-full w-full">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            </span>
          )}
        </button>
      </div>

      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={isListening ? "Listening..." : "Ask Jarvis anything..."}
        disabled={isSending || isListening}
        className="flex-1 w-full bg-gray-700 border border-gray-600 rounded-full py-2.5 px-5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50"
      />

      <button
        type="submit"
        disabled={!inputValue.trim() || isSending}
        className="w-11 h-11 bg-cyan-500 text-white rounded-full flex items-center justify-center transition-colors duration-200 hover:bg-cyan-400 disabled:bg-gray-600 disabled:cursor-not-allowed"
        aria-label="Send message"
      >
        <SendIcon className="w-5 h-5" />
      </button>
    </form>
  );
};
