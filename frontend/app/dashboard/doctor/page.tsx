'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatsCard } from '@/components/dashboard/StatsCard';
import api from '@/lib/axios';
import Link from 'next/link';

export default function DoctorDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({ pending: 0, today: 0, total: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await api.get('/appointments/me');
    setAppointments(res.data);
    // Calculate stats (simplified)
    const pending = res.data.filter((a: any) => a.status === 'pending').length;
    const today = res.data.filter((a: any) => new Date(a.scheduledStartTime).toDateString() === new Date().toDateString()).length;
    setStats({ pending, today, total: res.data.length });
  };

  const updateStatus = async (id: string, status: string) => {
    await api.put('/appointments/status', { appointmentId: id, status });
    fetchData(); // Refresh list
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome back, Dr. {user?.lastName}</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your practice efficiently today.</p>
        </div>
        <Link href="/dashboard/doctor/availability" className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all">
          + Set Availability
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard title="Pending Requests" value={stats.pending} icon="⏳" color="yellow" />
        <StatsCard title="Today's Appointments" value={stats.today} icon="📅" color="blue" />
        <StatsCard title="Total Patients" value={stats.total} icon="👨‍⚕️" color="teal" />
      </div>

      {/* Appointment Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Upcoming Appointments</h2>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-700/50">
          {appointments.length === 0 ? (
            <p className="p-6 text-center text-gray-500 dark:text-gray-400 italic">No appointments scheduled yet.</p>
          ) : (
            appointments.map((apt: any) => (
              <div key={apt.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                <div className="flex-1 mb-3 md:mb-0">
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full
                      ${apt.status === 'pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                        apt.status === 'confirmed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 
                        'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>
                      {apt.status.toUpperCase()}
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {apt.patient?.firstName} {apt.patient?.lastName}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {new Date(apt.scheduledStartTime).toLocaleString()} · {apt.reason || 'General Consultation'}
                  </p>
                </div>
                
                {apt.status === 'pending' && (
                  <div className="flex space-x-3">
                    <button onClick={() => updateStatus(apt.id, 'confirmed')} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition">
                      Accept
                    </button>
                    <button onClick={() => updateStatus(apt.id, 'rejected')} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition">
                      Decline
                    </button>
                  </div>
                )}
                
                {apt.status === 'confirmed' && (
                  <Link href={`/consultation/${apt.id}`} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition">
                    Start Video Call
                  </Link>
                )}
              </div>
            ))
          )}
        </div>
      </GlassCard>
    </div>
  );
}