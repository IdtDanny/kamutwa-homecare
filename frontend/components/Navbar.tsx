'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { ThemeToggle } from './ThemeToggle';
import { LanguageToggle } from './LanguageToggle';

export function Navbar() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">Kamutwa</span>
            <span className="text-gray-600 dark:text-gray-300 font-light text-sm hidden sm:block">Health</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex space-x-8 items-center text-gray-700 dark:text-gray-300">
            <Link href="/#services" className="hover:text-blue-600 dark:hover:text-blue-400">{t('services')}</Link>
            <Link href="/#about" className="hover:text-blue-600 dark:hover:text-blue-400">{t('about')}</Link>
            <Link href="/#testimonials" className="hover:text-blue-600 dark:hover:text-blue-400">{t('testimonials_title')}</Link>
            <Link href="/#contact" className="hover:text-blue-600 dark:hover:text-blue-400">{t('contact')}</Link>
            <Link href="/help" className="hover:text-blue-600 dark:hover:text-blue-400">Help</Link>
            <Link href="mailto:support@kamutwahealth.rw" className="hover:text-blue-600 dark:hover:text-blue-400">Support</Link>
          </div>

          {/* Right side: Auth + Toggles */}
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <LanguageToggle />
            {user ? (
              <div className="flex items-center space-x-2">
                <span className="text-sm hidden sm:block dark:text-gray-300">
                  {t('hi')} {user.firstName}
                </span>
                <Link
                  href={user.role === 'doctor' ? '/dashboard/doctor' : '/dashboard/patient'}
                  className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  {t('dashboard')}
                </Link>
                <button
                  onClick={logout}
                  className="text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                >
                  {t('logout')}
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link href="/login" className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600">
                  {t('login')}
                </Link>
                <Link href="/register" className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  {t('register')}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

// // frontend/components/Navbar.tsx
// 'use client';
// import Link from 'next/link';
// import { useAuth } from '@/context/AuthContext';
// import { ThemeToggle } from './ThemeToggle';
// import { useLanguage } from '@/context/LanguageContext';
// import {LanguageToggle} from './LanguageToggle';

// export function Navbar() {
//   const { t } = useLanguage();
//   const { user, logout } = useAuth();

//   return (
//     <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm sticky top-0 z-50 transition-colors">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <Link href="/" className="flex items-center space-x-2">
//             <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">Kamutwa</span>
//             <span className="text-gray-600 dark:text-gray-300 font-light text-sm hidden sm:block">Health Center</span>
//           </Link>

//           {/* Desktop Nav Links */}
//           <div className="hidden md:flex space-x-8 items-center text-gray-700 dark:text-gray-300">
//             <Link href="/#services" className="hover:text-blue-600 dark:hover:text-blue-400">{t('Services')}</Link>
//             <Link href="/#about" className="hover:text-blue-600 dark:hover:text-blue-400">{t('About')}</Link>
//             <Link href="/#testimonials" className="hover:text-blue-600 dark:hover:text-blue-400">{t('Testimonials')}</Link>
//             <Link href="/#contact" className="hover:text-blue-600 dark:hover:text-blue-400">{t('Contact')}</Link>
//           </div>

//           {/* Right side: Auth + Theme */}
//           <div className="flex items-center space-x-3">
//             <LanguageToggle />
//             <ThemeToggle />
//             {user ? (
//               <div className="flex items-center space-x-2">
//                 <span className="text-sm hidden sm:block dark:text-gray-300">Hi, {user.firstName}</span>
//                 <Link 
//                   href={user.role === 'doctor' ? '/dashboard/doctor' : '/dashboard/patient'}
//                   className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
//                 >
//                   Dashboard
//                 </Link>
//                 <button onClick={logout} className="text-sm text-red-600 hover:text-red-700 dark:text-red-400">
//                   Logout
//                 </button>
//               </div>
//             ) : (
//               <div className="flex items-center space-x-2">
//                 <Link href="/login" className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600">{t('Login')}</Link>
//                 <Link href="/register" className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
//                   {t('Register')}
//                 </Link>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }