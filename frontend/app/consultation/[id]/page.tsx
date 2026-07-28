'use client';
import { useState } from 'react';
import { VideoCall } from '@/components/consultation/VideoCall';
import { ChatPanel } from '@/components/consultation/ChatPanel';
import { GlassCard } from '@/components/ui/GlassCard';

export default function ConsultationPage({ params }: { params: { id: string } }) {
  const [showChat, setShowChat] = useState(true);

  return (
    <div className="h-screen flex flex-col md:flex-row bg-gray-100 dark:bg-gray-900 p-4 gap-4">
      {/* Video Section (70%) */}
      <div className="flex-1 relative">
        <VideoCall appointmentId={params.id} recipientId="doctor-uuid-placeholder" />
        
        {/* Floating Toggle Chat Button */}
        <button 
          onClick={() => setShowChat(!showChat)}
          className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md p-3 rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          💬
        </button>
      </div>

      {/* Chat Sidebar (30% - Collapsible) */}
      <div className={`${showChat ? 'w-full md:w-1/3' : 'w-0 overflow-hidden'} transition-all duration-300 ease-in-out`}>
        {showChat && (
          <GlassCard className="h-full flex flex-col p-0">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700/50 font-semibold flex justify-between">
              <span>Live Chat</span>
              <button onClick={() => setShowChat(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <ChatPanel appointmentId={params.id} />
          </GlassCard>
        )}
      </div>
    </div>
  );
}