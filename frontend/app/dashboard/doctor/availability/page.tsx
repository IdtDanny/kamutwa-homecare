'use client';
import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';

export default function SetAvailability() {
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/appointments/availability', { startTime: start, endTime: end });
      router.push('/dashboard/doctor');
    } catch (err) {
      alert('Error setting availability');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <GlassCard className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Set Your Availability</h1>
        <p className="text-gray-500 dark:text-gray-400">Select the time slots you are free to see patients.</p>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Start Time</label>
              <input 
                type="datetime-local" 
                value={start} 
                onChange={(e) => setStart(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">End Time</label>
              <input 
                type="datetime-local" 
                value={end} 
                onChange={(e) => setEnd(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                required 
              />
            </div>
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Publish Availability'}
          </button>
        </form>
      </GlassCard>
    </div>
  );
}