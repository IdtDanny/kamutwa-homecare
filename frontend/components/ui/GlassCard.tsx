'use client';
export function GlassCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-white/20 dark:border-gray-700/50 shadow-xl rounded-2xl p-6 transition-all hover:shadow-2xl ${className}`}>
      {children}
    </div>
  );
}