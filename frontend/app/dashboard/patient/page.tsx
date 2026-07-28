// 'use client';
// import { useAuth } from '@/context/AuthContext';
// import { useEffect, useState } from 'react';
// import api from '@/lib/axios';

// export default function PatientDashboard() {
//   const { user } = useAuth();
//   const [appointments, setAppointments] = useState([]);

//   useEffect(() => {
//     api.get('/appointments/me').then(res => setAppointments(res.data));
//   }, []);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Welcome, {user?.firstName}!</h1>
      
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white p-4 rounded-lg shadow">
//           <h2 className="font-semibold mb-2">Book Appointment</h2>
//           <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
//             Find a Doctor
//           </button>
//         </div>
//         <div className="bg-white p-4 rounded-lg shadow col-span-2">
//           <h2 className="font-semibold mb-2">Upcoming Appointments</h2>
//           {appointments.length === 0 ? (
//             <p className="text-gray-500">No upcoming appointments</p>
//           ) : (
//             <ul className="space-y-2">
//               {appointments.map((apt: any) => (
//                 <li key={apt.id} className="border-b pb-2">
//                   <p className="font-medium">Dr. {apt.doctor?.lastName}</p>
//                   <p className="text-sm text-gray-600">
//                     {new Date(apt.scheduledStartTime).toLocaleString()} - Status: {apt.status}
//                   </p>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// Elegant and more detailed version of the patient dashboard with a welcome banner, action cards, and a list of upcoming appointments.
'use client';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import Link from 'next/link';

export default function PatientDashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    api.get('/appointments/me').then(res => setAppointments(res.data));
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-RW', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'CONFIRMED': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      case 'PENDING':   return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'CANCELLED': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      case 'COMPLETED': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
      default:          return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-900 dark:to-indigo-900 rounded-2xl p-8 text-white shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
                {user?.firstName?.charAt(0) || 'P'}
              </div>
              <div>
                <h1 className="text-2xl font-bold">{t('welcome_back')}, {user?.firstName}!</h1>
                <p className="text-blue-100">{t('patient_dashboard_sub')} • {new Date().toLocaleDateString('en-RW', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="bg-white/10 px-4 py-2 rounded-lg text-sm backdrop-blur-sm">
                {t('total_appointments')}: {appointments.length}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/doctors" className="group">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{t('find_doctor')}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t('book_new_consultation')}</p>
                </div>
                <svg className="w-5 h-5 ml-auto text-gray-400 group-hover:text-blue-500 dark:group-hover:text-blue-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{t('health_records')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('view_history')}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{t('my_schedule')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('upcoming_visits')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{t('upcoming_appointments')}</h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">{appointments.length} {t('upcoming')}</span>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {appointments.length === 0 ? (
              <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                <svg className="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p>{t('no_upcoming')}</p>
                <Link href="/doctors" className="text-blue-600 dark:text-blue-400 hover:underline mt-2 inline-block">
                  {t('book_first_visit')} →
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-gray-100 dark:divide-gray-700">
                {appointments.map((apt: any) => (
                  <li key={apt.id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-300 font-bold">
                          {apt.doctor?.firstName?.charAt(0) || 'D'}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {t('dr')}. {apt.doctor?.firstName} {apt.doctor?.lastName}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {formatDate(apt.scheduledStartTime)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(apt.status)}`}>
                          {apt.status === 'CONFIRMED' ? t('confirmed') :
                           apt.status === 'PENDING' ? t('pending') :
                           apt.status === 'CANCELLED' ? t('cancelled') :
                           apt.status === 'COMPLETED' ? t('completed') : apt.status}
                        </span>
                        {apt.reason && (
                          <span className="text-xs text-gray-400 dark:text-gray-500 max-w-[150px] truncate">
                            {apt.reason}
                          </span>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}