'use client';
import { GlassCard } from '@/components/ui/GlassCard';

export function StatsCard({ title, value, icon, color = 'blue' }: any) {
  return (
    <GlassCard className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{title}</p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-xl bg-${color}-100 dark:bg-${color}-900/30 text-${color}-600 dark:text-${color}-400`}>
        {icon}
      </div>
    </GlassCard>
  );
}