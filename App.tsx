import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ChatWindow } from './components/ChatWindow';
import { getAiResponse } from './services/geminiService';
import { useVoiceRecognition } from './hooks/useVoiceRecognition';
import { Message, MessageAuthor, Source } from './types';
import { MicIcon } from './components/icons/MicIcon';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const savedMessages = localStorage.getItem('jarvis-chat-history');
      if (savedMessages) {
        const parsedMessages = JSON.parse(savedMessages) as Message[];
        // Convert timestamp strings back to Date objects
        return parsedMessages.map(msg => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }));
      }
    } catch (error) {
      console.error("Could not load messages from local storage:", error);
    }
    return []; // Return empty array if nothing is saved or on error
  });
  
  const [isAwaitingResponse, setIsAwaitingResponse] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Effect to save messages to local storage whenever they change
  useEffect(() => {
    try {
      if (messages.length > 0) {
        localStorage.setItem('jarvis-chat-history', JSON.stringify(messages));
      }
    } catch (error) {
      console.error("Could not save messages to local storage:", error);
    }
  }, [messages]);


  const addMessage = (text: string, author: MessageAuthor, sources?: Source[]) => {
    setMessages(prev => [...prev, { text, author, timestamp: new Date(), sources }]);
  };
  
  const processUserMessage = useCallback(async (text: string) => {
    if (!text.trim() || isAwaitingResponse) return;
    addMessage(text, 'user');
    setIsAwaitingResponse(true);
    setError(null);
    try {
      const { text: aiResponse, sources } = await getAiResponse(text);
      addMessage(aiResponse, 'ai', sources);
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(errorMessage);
      addMessage(`Error: ${errorMessage}`, 'ai');
    } finally {
      setIsAwaitingResponse(false);
    }
  }, [isAwaitingResponse]);


  const {
    isListening,
    transcript,
    startListening,
    stopListening,
    error: voiceError,
    isAvailable,
  } = useVoiceRecognition();

  useEffect(() => {
    if (transcript) {
      processUserMessage(transcript);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transcript]);

  // Set initial greeting from AI only if no messages were loaded from storage
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          text: "Hello. I'm Jarvis, your personal AI assistant. How can I help you today?",
          author: 'ai',
          timestamp: new Date()
        }
      ]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100">
      <Header />
      <main className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-3 gap-8 p-4 sm:p-6 lg:p-8">
        <div className="hidden lg:block lg:col-span-1">
          <Dashboard />
        </div>
        <div className="col-span-1 lg:col-span-2 flex flex-col h-full bg-gray-800/50 rounded-2xl border border-gray-700/50 shadow-2xl shadow-black/20">
          <ChatWindow
            messages={messages}
            isAwaitingResponse={isAwaitingResponse}
            error={error}
            onSendMessage={processUserMessage}
            isListening={isListening}
            isVoiceAvailable={isAvailable}
            onVoiceClick={isListening ? stopListening : startListening}
            voiceError={voiceError}
          />
        </div>
      </main>
      <div className="fixed bottom-4 right-4 lg:hidden">
        <button
          onClick={isListening ? stopListening : startListening}
          className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
            isListening
              ? 'bg-red-500 animate-pulse'
              : 'bg-cyan-500 hover:bg-cyan-400'
          }`}
          aria-label={isListening ? 'Stop listening' : 'Start listening'}
        >
          <MicIcon className="w-8 h-8 text-white" />
        </button>
      </div>
    </div>
  );
};

export default App;