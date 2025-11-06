import React from 'react';
import { CalendarIcon } from './icons/CalendarIcon';
import { MailIcon } from './icons/MailIcon';
import { DocumentTextIcon } from './icons/DocumentTextIcon';
import { MagnifyingGlassIcon } from './icons/MagnifyingGlassIcon';

const DashboardCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  colorClass: string;
}> = ({ icon, title, children, colorClass }) => (
  <div className="bg-gray-800/50 p-5 rounded-xl border border-gray-700/50 shadow-lg hover:border-gray-600 transition-colors duration-300">
    <div className="flex items-center gap-4 mb-3">
      <div className={`p-2 rounded-lg ${colorClass}`}>
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-200">{title}</h3>
    </div>
    <div className="text-gray-400 text-sm space-y-2">
      {children}
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="p-4 bg-gray-800/30 rounded-2xl border border-gray-700/30 h-full overflow-y-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-100 px-2">Integrations</h2>
      <div className="space-y-4">
        <DashboardCard
          icon={<CalendarIcon className="w-6 h-6 text-white" />}
          title="Calendar"
          colorClass="bg-blue-500/80"
        >
          <p><strong>Next Event:</strong> Project Phoenix Sync</p>
          <p><strong>Time:</strong> 2:00 PM - 2:30 PM</p>
          <p>You have 3 more events today.</p>
        </DashboardCard>
        <DashboardCard
          icon={<MailIcon className="w-6 h-6 text-white" />}
          title="Email"
          colorClass="bg-red-500/80"
        >
          <p><strong>Unread:</strong> 5</p>
          <p><strong>From:</strong> Sarah Dane</p>
          <p><strong>Subject:</strong> Re: Q3 Marketing Report</p>
        </DashboardCard>
        <DashboardCard
          icon={<DocumentTextIcon className="w-6 h-6 text-white" />}
          title="Notes"
          colorClass="bg-yellow-500/80"
        >
          <p><strong>Last Edited:</strong> "Ideas for Jarvis v2"</p>
          <p><strong>Total Notes:</strong> 14</p>
          <p>Added 2 new notes today.</p>
        </DashboardCard>
        <DashboardCard
          icon={<MagnifyingGlassIcon className="w-6 h-6 text-white" />}
          title="Web Search"
          colorClass="bg-green-500/80"
        >
          <p><strong>Status:</strong> Active & Connected.</p>
          <p><strong>Example:</strong> "What are the top headlines today?"</p>
          <p>Jarvis can search the web for real-time information.</p>
        </DashboardCard>
      </div>
    </div>
  );
};