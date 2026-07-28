'use client';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { GlassCard } from '@/components/ui/GlassCard';

export default function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // API call to send message would go here
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{t('contact_title')}</h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">{t('contact_sub')}</p>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📍</span>
              <span className="text-gray-700 dark:text-gray-300">Kamutwa, Rwanda</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📞</span>
              <span className="text-gray-700 dark:text-gray-300">+250 788 123 456</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-2xl">✉️</span>
              <span className="text-gray-700 dark:text-gray-300">info@kamutwahealth.rw</span>
            </div>
          </div>
        </div>

        <GlassCard className="p-6">
          {submitted ? (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-xl font-semibold text-green-600 dark:text-green-400">{t('success_message')}</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2">We'll get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('name')}</label>
                <input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('email')}</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('message')}</label>
                <textarea required rows={5} value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all">
                {t('send_message')}
              </button>
            </form>
          )}
        </GlassCard>
      </div>
    </div>
  );
}