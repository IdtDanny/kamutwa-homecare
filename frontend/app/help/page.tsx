'use client';
import { useLanguage } from '@/context/LanguageContext';
import { GlassCard } from '@/components/ui/GlassCard';

export default function HelpPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">{t('help_title')}</h1>
      <div className="space-y-6">
        <GlassCard>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">{t('help_faq_1_q')}</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">{t('help_faq_1_a')}</p>
        </GlassCard>
        <GlassCard>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">{t('help_faq_2_q')}</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">{t('help_faq_2_a')}</p>
        </GlassCard>
        <GlassCard>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">{t('is_my_data_safe')}</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">{t('is_my_data_safe_a')}</p>
        </GlassCard>
      </div>
    </div>
  );
}