'use client';
import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';

export function ChatPanel({ appointmentId }: { appointmentId: string }) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [messages, setMessages] = useState<{ senderId: string; message: string; timestamp: string }[]>([]);
  const [input, setInput] = useState('');
  const [socket, setSocket] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const socketInstance = io(process.env.NEXT_PUBLIC_SOCKET_URL!, {
      extraHeaders: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` }
    });
    setSocket(socketInstance);

    socketInstance.on('receive_message', (data: any) => {
      setMessages(prev => [...prev, data]);
    });

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || !socket) return;
    // In a real app, you would know the recipient ID from the appointment
    socket.emit('send_message', { recipientId: 'doctor-uuid', message: input });
    setMessages(prev => [...prev, { senderId: user?.id || 'me', message: input, timestamp: new Date().toISOString() }]);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] px-4 py-2 rounded-2xl ${msg.senderId === user?.id ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white'}`}>
              <p className="text-sm">{msg.message}</p>
              <span className="text-[10px] opacity-70 mt-1 block text-right">
                {new Date(msg.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700/50 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <div className="flex gap-2">
          <input 
            type="text" 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder={t('chat_placeholder')}
            className="flex-1 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button onClick={sendMessage} className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-4 py-2 rounded-xl font-medium shadow hover:shadow-md transition">
            {t('chat_send')}
          </button>
        </div>
      </div>
    </div>
  );
}