
import React from 'react';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-800/30 border-b border-gray-700/50 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center ring-2 ring-cyan-500/50">
           <span className="text-xl font-bold text-gray-900">J</span>
        </div>
        <h1 className="text-xl font-bold text-gray-200 tracking-wider">
          Jarvis <span className="font-light text-gray-400">Local AI</span>
        </h1>
      </div>
      <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full text-sm text-green-300">
        <ShieldCheckIcon className="w-4 h-4" />
        <span>Secure Local Connection</span>
      </div>
    </header>
  );
};
