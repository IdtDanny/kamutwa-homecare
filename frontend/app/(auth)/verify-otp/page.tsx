// app/(auth)/verify-otp/page.tsx
import { Suspense } from 'react';
import VerifyOtpContent from '@/components/VerifyOtpContent';

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <VerifyOtpContent />
    </Suspense>
  );
}

// 'use client';
// import { useState } from 'react';
// import { useAuth } from '@/context/AuthContext';
// import { useLanguage } from '@/context/LanguageContext';
// import { useSearchParams } from 'next/navigation';
// import { GlassCard } from '@/components/ui/GlassCard';

// export default function VerifyOtpPage() {
//   const { verifyOtp } = useAuth();
//   const { t } = useLanguage();
//   const searchParams = useSearchParams();
//   const identifier = searchParams.get('identifier') || '';
//   const [code, setCode] = useState('');
//   const [error, setError] = useState('');

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       setError('');
//       await verifyOtp(identifier, code);
//     } catch (err: any) {
//       setError(err.response?.data?.message || t('error'));
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-teal-50 dark:from-gray-900 dark:to-gray-800 p-4">
//       <GlassCard className="w-full max-w-md p-8 space-y-6">
//         <div className="text-center">
//           <div className="text-6xl mb-4">🔐</div>
//           <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('otp_title')}</h1>
//           <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{t('otp_sub')} ({identifier})</p>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('otp_code')}</label>
//             <input 
//               type="text" 
//               value={code} 
//               onChange={(e) => setCode(e.target.value)} 
//               placeholder="123456"
//               className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none text-center text-2xl tracking-widest"
//               maxLength={6}
//               required 
//             />
//           </div>
//           {error && <p className="text-red-500 text-sm text-center">{error}</p>}
//           <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all">
//             {t('verify_otp')}
//           </button>
//         </form>

//         <p className="text-center text-sm text-gray-600 dark:text-gray-400">
//           {t('resend_otp')} <button className="text-blue-600 font-medium hover:underline">Click here</button>
//         </p>
//       </GlassCard>
//     </div>
//   );
// }