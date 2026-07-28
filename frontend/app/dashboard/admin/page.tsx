'use client';
import { useLanguage } from '@/context/LanguageContext';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatsCard } from '@/components/dashboard/StatsCard';

export default function AdminDashboard() {
  const { t } = useLanguage();
  const stats = { users: 124, doctors: 15, appointments: 342, pending: 12 };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('admin_dashboard_title')}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard title={t('total_users')} value={stats.users} icon="👤" color="blue" />
        <StatsCard title={t('total_doctors')} value={stats.doctors} icon="👨‍⚕️" color="teal" />
        <StatsCard title={t('total_appointments')} value={stats.appointments} icon="📅" color="purple" />
        <StatsCard title={t('pending_approvals')} value={stats.pending} icon="⏳" color="yellow" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard>
          <h2 className="text-lg font-semibold mb-4 dark:text-white">{t('manage_users')}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{t('manage_users')}... (view/edit patients/doctors)</p>
          <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:shadow-md transition">{t('view_all')}</button>
        </GlassCard>
        <GlassCard>
          <h2 className="text-lg font-semibold mb-4 dark:text-white">{t('system_config')}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">SMS, notifications, and platform settings</p>
          <button className="mt-4 bg-teal-600 text-white px-4 py-2 rounded-lg shadow hover:shadow-md transition">{t('configure')}</button>
        </GlassCard>
      </div>
    </div>
  );
}