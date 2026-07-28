'use client';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type Language = 'kin' | 'en' | 'fre';

// ------------------------------------------------------------------
// Translations – ALL UI strings (Public, Dashboards, Auth, Chat, etc.)
// ------------------------------------------------------------------
const translations: Record<Language, Record<string, string>> = {
  kin: {
    // --- Navigation ---
    hi: 'Muraho',
    home: 'Ahabanza',
    services: 'Serivisi',
    about: 'Ibyerekeye',
    contact: 'Twandikire',
    login: 'Injira',
    register: 'Iyandikishe',
    dashboard: 'Ikibaho',
    logout: 'Sohoka',
    help: 'Ubufasha',
    support: 'Inkunga',

    // --- Hero ---
    hero_title: 'Ubuzima Bwiza, Kuri buriwese Aho Ari Hose',
    hero_sub: 'Duhuza abarwayi mu Rwanda n\'abaganga b\'inzobere binyuze mu makuru, amajwi, n\'amabwiriza.',
    hero_start: 'Tangira',
    hero_learn: 'Menya byinshi',

    // --- Services ---
    services_title: 'Serivisi zacu z\'ibanze',
    services_sub: 'Zateguwe kugira ngo zorohewe gukoreshwa.',
    virtual_consult: 'Guhuza n\'umuganga',
    virtual_desc: 'Hura n\'abaganga binyuze mu makuru cyangwa amajwi.',
    smart_scheduling: 'Guteganya amasomo',
    smart_desc: 'Teganya amasomo mu gihe nyacyo ukoresheje ububasha bw\'umuganga.',
    chronic_care: 'Kubungabunga indwara z\'igihe',
    chronic_desc: 'Ibyo gufata imiti n\'ubugenzuzi bw\'indwara z\'igihe.',

    // --- About ---
    about_title: 'Ibyerekeye Kamutwa Post Health Center',
    about_desc1: 'Iherereye mu gice cy\'u Rwanda, intego yacu ni uguhuza abarwayi b\'intara n\'ubuvuzi bwo hejuru.',
    about_desc2: 'Iki ikibaho kizana ubuvuzi bw\'umwihariko ku barwayi badashobora kujya kwa muganga.',
    about_stats1: 'Barenga 5,000 abarwayi buri mwaka',
    about_stats2: '15+ abaganga babigize umwuga',
    about_stats3: 'Amakuru y\'ihutirwa 24/7',

    // --- Testimonials ---
    testimonials_title: 'Ibyo abarwayi bacu bavuga',

    // --- Partners ---
    partners_title: 'Bizeyeye n\'imiryango ikomeye',

    // --- CTA ---
    cta_title: 'Muri kumwe?',
    cta_desc: 'Yinjiye mu barwayi bashimishijwe n\'ubuvuzi bwiza bubaturuka mu nzu.',
    cta_btn: 'Kora konti yawe ku buntu',

    // --- Privacy / Footer ---
    privacy: 'Amabwiriza y\'ibanga',
    terms: 'Amategeko',
    telemedicine_guidelines: 'Amabwiriza ya Telemedisine',

    // --- Common ---
    loading: 'Birategereje...',
    error: 'Habaye ikosa',
    success_message: 'Ubutumwa bwawe bwoherejwe!',

    // --- Login / Auth ---
    welcome_back: 'Murakaza neza',
    sign_in_sub: 'Injira muri konti yawe ya Kamutwa',
    email_address: 'Imeli',
    password: 'Ijambo ry\'ibanga',
    sign_in: 'Injira',
    signing_in: 'Uri kwinjira...',
    no_account: 'Nta konti ufite?',
    register_free: 'Iyandikishe ubuntu',
    login_failed: 'Imeli cyangwa ijambo ry\'ibanga ntibikwiye',

    // --- Register ---
    register_title: 'Iyandikishe',
    register_sub: 'Kora konti yawe kugira ngo ubone ubuvuzi',
    first_name: 'Izina rya mbere',
    last_name: 'Izina ry\'umuryango',
    phone: 'Nimero ya terefone',
    confirm_password: 'Emeza ijambo ry\'ibanga',
    already_have_account: 'Usanzwe ufite konti?',

    // --- OTP ---
    otp_title: 'Emeza kodi yawe',
    otp_sub: 'Tumye kode yo kugenzura ku imeli cyangwa terefone yawe',
    otp_code: 'Kode ya OTP',
    verify_otp: 'Emeza',
    resend_otp: 'Ohereza kode nshya',

    // --- Patient Dashboard ---
    patient_dashboard_sub: 'Urubuga rw\'umurwayi',
    total_appointments: 'Amakuru yose',
    find_doctor: 'Shakisha muganga',
    book_new_consultation: 'Andika konsiltasiyo nshya',
    health_records: 'Amakuru y\'ubuzima',
    view_history: 'Reba amateka yawe',
    my_schedule: 'Gahunda yanjye',
    upcoming_visits: 'Amaterankunga azaza',
    upcoming_appointments: 'Amakuru azaza',
    upcoming: 'azaza',
    no_upcoming: 'Nta makuru azaza',
    book_first_visit: 'Iyandikishe ubanza',
    dr: 'Dr',
    confirmed: 'Byemejwe',
    pending: 'Bitegerejwe',
    cancelled: 'Byahagaritswe',
    completed: 'Byarangiye',
    book_appointment_btn: 'Teganya amakuru',
    pending_requests: 'Ububusabe butegereje',
    total_visits: 'Amakuru yose y\'amakuru',
    my_appointments: 'Amakuru yanjye',
    no_appointments: 'Nta makuru afite',

    // --- Doctor Dashboard ---
    doctor_dashboard: 'Ikibaho cy\'umuganga',
    manage_availability: 'Kubungabunga ububasha',
    accept_btn: 'Emeza',
    decline_btn: 'Hagarika',
    start_call_btn: 'Tangira guhamagara',
    set_availability: 'Set Availability',
    publish_availability: 'Tangaza ububasha',
    start_time_label: 'Igihe cyo gutangira',
    end_time_label: 'Igihe cyo kurangira',

    // --- Admin Dashboard ---
    admin_dashboard_title: 'Ikibaho cy\'umuyobozi',
    total_users: 'Abakoresha bose',
    total_doctors: 'Abaganga bose',
    pending_approvals: 'Ibyemejwe bitegereje',
    manage_users: 'Kubungabunga abakoresha',
    system_config: 'Gukonfigura sisitemu',
    view_all: 'Reba byose',
    configure: 'Konfigura',

    // --- Consultation / Video / Chat ---
    join_call: 'Injira mu makuru',
    chat_placeholder: 'Andika ubutumwa...',
    chat_send: 'Ohereza',
    end_call: 'Rangiza guhamagara',
    mute: 'Guca amajwi',
    camera: 'Kamera',

    // --- Contact Page ---
    contact_title: 'Twandikire',
    contact_sub: 'Urafite ikibazo? Twandikire!',
    name: 'Izina',
    message: 'Ubutumwa',
    send_message: 'Ohereza ubutumwa',

    // --- Help Page ---
    help_title: 'Ubufasha n\'Ibibazo',
    help_faq_1_q: 'Ni gute nteganya amakuru?',
    help_faq_1_a: 'Injira, ujye ku ikibaho cyawe, ukande "Shakisha muganga", uhitemo igihe kiriho, hanyuma ukemeze.',
    help_faq_2_q: 'Niba nta interineti nfite, ni gute nkora?',
    help_faq_2_a: 'Urashobora kureba amakuru yawe nta interineti, ariko kugira ngo uhamagare, ukeneye interineti.',
  },

  en: {
    // --- Navigation ---
    hi: 'Hi',
    home: 'Home',
    services: 'Services',
    about: 'About',
    contact: 'Contact',
    login: 'Login',
    register: 'Register',
    dashboard: 'Dashboard',
    logout: 'Logout',
    help: 'Help',
    support: 'Support',

    // --- Hero ---
    hero_title: 'Quality Healthcare, Delivered to Your Doorstep',
    hero_sub: 'Connecting patients in rural Rwanda with trusted doctors through video, chat, and seamless appointment booking.',
    hero_start: 'Get Started',
    hero_learn: 'Learn More',

    // --- Services ---
    services_title: 'Our Core Services',
    services_sub: 'Designed for accessibility and ease of use.',
    virtual_consult: 'Virtual Consultations',
    virtual_desc: 'Connect with doctors via secure video or audio calls.',
    smart_scheduling: 'Smart Scheduling',
    smart_desc: 'Book appointments in real-time based on doctor availability.',
    chronic_care: 'Chronic Care Management',
    chronic_desc: 'Medication reminders and health tracking for chronic diseases.',

    // --- About ---
    about_title: 'About Kamutwa Post Health Center',
    about_desc1: 'Located in the heart of Rwanda, our mission is to bridge the healthcare gap for remote communities.',
    about_desc2: 'This digital platform brings specialist care to patients who cannot easily travel to the clinic.',
    about_stats1: 'Serving over 5,000 patients annually',
    about_stats2: '15+ dedicated healthcare professionals',
    about_stats3: '24/7 emergency response support',

    // --- Testimonials ---
    testimonials_title: 'What Our Patients Say',

    // --- Partners ---
    partners_title: 'Trusted by Leading Organizations',

    // --- CTA ---
    cta_title: 'Ready to Get Started?',
    cta_desc: 'Join thousands of satisfied patients receiving quality care from home.',
    cta_btn: 'Create Your Free Account',

    // --- Privacy / Footer ---
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    telemedicine_guidelines: 'Telemedicine Guidelines',

    // --- Common ---
    loading: 'Loading...',
    error: 'An error occurred',
    success_message: 'Your message has been sent!',

    // --- Login / Auth ---
    welcome_back: 'Welcome Back',
    sign_in_sub: 'Sign in to your Kamutwa account',
    email_address: 'Email Address',
    password: 'Password',
    sign_in: 'Sign In',
    signing_in: 'Signing in...',
    no_account: "Don't have an account?",
    register_free: 'Register free',
    login_failed: 'Invalid email or password',

    // --- Register ---
    register_title: 'Register',
    register_sub: 'Create your account to access care',
    first_name: 'First Name',
    last_name: 'Last Name',
    phone: 'Phone Number',
    confirm_password: 'Confirm Password',
    already_have_account: 'Already have an account?',

    // --- OTP ---
    otp_title: 'Verify Your Code',
    otp_sub: 'We sent a verification code to your email or phone',
    otp_code: 'OTP Code',
    verify_otp: 'Verify',
    resend_otp: 'Resend Code',

    // --- Patient Dashboard ---
    patient_dashboard_sub: 'Patient Dashboard',
    total_appointments: 'Total Appointments',
    find_doctor: 'Find a Doctor',
    book_new_consultation: 'Book a new consultation',
    health_records: 'Health Records',
    view_history: 'View your history',
    my_schedule: 'My Schedule',
    upcoming_visits: 'Upcoming visits',
    upcoming_appointments: 'Upcoming Appointments',
    upcoming: 'upcoming',
    no_upcoming: 'No upcoming appointments',
    book_first_visit: 'Book your first visit',
    dr: 'Dr',
    confirmed: 'Confirmed',
    pending: 'Pending',
    cancelled: 'Cancelled',
    completed: 'Completed',
    book_appointment_btn: 'Book Appointment',
    pending_requests: 'Pending Requests',
    total_visits: 'Total Visits',
    my_appointments: 'My Appointments',
    no_appointments: 'No appointments found',

    // --- Doctor Dashboard ---
    doctor_dashboard: 'Doctor Dashboard',
    manage_availability: 'Manage Availability',
    accept_btn: 'Accept',
    decline_btn: 'Decline',
    start_call_btn: 'Start Call',
    set_availability: 'Set Availability',
    publish_availability: 'Publish Availability',
    start_time_label: 'Start Time',
    end_time_label: 'End Time',

    // --- Admin Dashboard ---
    admin_dashboard_title: 'Admin Dashboard',
    total_users: 'Total Users',
    total_doctors: 'Total Doctors',
    pending_approvals: 'Pending Approvals',
    manage_users: 'Manage Users',
    system_config: 'System Config',
    view_all: 'View All',
    configure: 'Configure',

    // --- Consultation / Video / Chat ---
    join_call: 'Join Call',
    chat_placeholder: 'Type a message...',
    chat_send: 'Send',
    end_call: 'End Call',
    mute: 'Mute',
    camera: 'Camera',

    // --- Contact Page ---
    contact_title: 'Contact Us',
    contact_sub: 'Have a question? Reach out!',
    name: 'Name',
    message: 'Message',
    send_message: 'Send Message',

    // --- Help Page ---
    help_title: 'Help & FAQs',
    help_faq_1_q: 'How do I book an appointment?',
    help_faq_1_a: 'Log in, go to your dashboard, click "Find a Doctor", select an available slot, and confirm.',
    help_faq_2_q: 'What if I lose internet?',
    help_faq_2_a: 'You can still view your appointments offline. You need internet to start a call.',
  },

  fre: {
    // --- Navigation ---
    hi: 'Salut',
    home: 'Accueil',
    services: 'Services',
    about: 'À propos',
    contact: 'Contact',
    login: 'Connexion',
    register: 'S\'inscrire',
    dashboard: 'Tableau de bord',
    logout: 'Déconnexion',
    help: 'Aide',
    support: 'Support',

    // --- Hero ---
    hero_title: 'Soins de qualité, livrés à votre porte',
    hero_sub: 'Mettre en relation les patients du Rwanda rural avec des médecins de confiance par vidéo, chat et prise de rendez-vous.',
    hero_start: 'Commencer',
    hero_learn: 'En savoir plus',

    // --- Services ---
    services_title: 'Nos services de base',
    services_sub: 'Conçus pour l\'accessibilité et la facilité d\'utilisation.',
    virtual_consult: 'Consultations virtuelles',
    virtual_desc: 'Connectez-vous avec des médecins par appels vidéo ou audio sécurisés.',
    smart_scheduling: 'Planification intelligente',
    smart_desc: 'Réservez des rendez-vous en temps réel selon la disponibilité des médecins.',
    chronic_care: 'Gestion des maladies chroniques',
    chronic_desc: 'Rappels de médicaments et suivi des maladies chroniques.',

    // --- About ---
    about_title: 'À propos du centre de santé Kamutwa',
    about_desc1: 'Situé au cœur du Rwanda, notre mission est de combler le fossé des soins de santé pour les communautés isolées.',
    about_desc2: 'Cette plateforme numérique apporte des soins spécialisés aux patients qui ne peuvent pas se rendre facilement à la clinique.',
    about_stats1: 'Plus de 5 000 patients servis par an',
    about_stats2: '15+ professionnels de santé dédiés',
    about_stats3: 'Assistance d\'urgence 24/7',

    // --- Testimonials ---
    testimonials_title: 'Ce que disent nos patients',

    // --- Partners ---
    partners_title: 'Approuvé par les grandes organisations',

    // --- CTA ---
    cta_title: 'Prêt à commencer?',
    cta_desc: 'Rejoignez des milliers de patients satisfaits recevant des soins de qualité à domicile.',
    cta_btn: 'Créez votre compte gratuit',

    // --- Privacy / Footer ---
    privacy: 'Politique de confidentialité',
    terms: 'Conditions d\'utilisation',
    telemedicine_guidelines: 'Directives de télémédecine',

    // --- Common ---
    loading: 'Chargement...',
    error: 'Une erreur s\'est produite',
    success_message: 'Votre message a été envoyé !',

    // --- Login / Auth ---
    welcome_back: 'Bienvenue',
    sign_in_sub: 'Connectez-vous à votre compte Kamutwa',
    email_address: 'Adresse e-mail',
    password: 'Mot de passe',
    sign_in: 'Se connecter',
    signing_in: 'Connexion en cours...',
    no_account: 'Pas de compte ?',
    register_free: 'Inscrivez-vous gratuitement',
    login_failed: 'Email ou mot de passe invalide',

    // --- Register ---
    register_title: 'S\'inscrire',
    register_sub: 'Créez votre compte pour accéder aux soins',
    first_name: 'Prénom',
    last_name: 'Nom de famille',
    phone: 'Numéro de téléphone',
    confirm_password: 'Confirmer le mot de passe',
    already_have_account: 'Vous avez déjà un compte ?',

    // --- OTP ---
    otp_title: 'Vérifiez votre code',
    otp_sub: 'Nous avons envoyé un code de vérification à votre e-mail ou téléphone',
    otp_code: 'Code OTP',
    verify_otp: 'Vérifier',
    resend_otp: 'Renvoyer le code',

    // --- Patient Dashboard ---
    patient_dashboard_sub: 'Tableau de bord patient',
    total_appointments: 'Total des rendez-vous',
    find_doctor: 'Trouver un médecin',
    book_new_consultation: 'Réserver une nouvelle consultation',
    health_records: 'Dossiers de santé',
    view_history: 'Voir votre historique',
    my_schedule: 'Mon emploi du temps',
    upcoming_visits: 'Visites à venir',
    upcoming_appointments: 'Rendez-vous à venir',
    upcoming: 'à venir',
    no_upcoming: 'Aucun rendez-vous à venir',
    book_first_visit: 'Réservez votre première visite',
    dr: 'Dr',
    confirmed: 'Confirmé',
    pending: 'En attente',
    cancelled: 'Annulé',
    completed: 'Terminé',
    book_appointment_btn: 'Réserver un rendez-vous',
    pending_requests: 'Demandes en attente',
    total_visits: 'Visites totales',
    my_appointments: 'Mes rendez-vous',
    no_appointments: 'Aucun rendez-vous trouvé',

    // --- Doctor Dashboard ---
    doctor_dashboard: 'Tableau de bord médecin',
    manage_availability: 'Gérer la disponibilité',
    accept_btn: 'Accepter',
    decline_btn: 'Refuser',
    start_call_btn: 'Démarrer l\'appel',
    set_availability: 'Définir la disponibilité',
    publish_availability: 'Publier la disponibilité',
    start_time_label: 'Heure de début',
    end_time_label: 'Heure de fin',

    // --- Admin Dashboard ---
    admin_dashboard_title: 'Tableau de bord admin',
    total_users: 'Total des utilisateurs',
    total_doctors: 'Total des médecins',
    pending_approvals: 'Approbations en attente',
    manage_users: 'Gérer les utilisateurs',
    system_config: 'Config. système',
    view_all: 'Tout afficher',
    configure: 'Configurer',

    // --- Consultation / Video / Chat ---
    join_call: 'Rejoindre l\'appel',
    chat_placeholder: 'Tapez un message...',
    chat_send: 'Envoyer',
    end_call: 'Terminer l\'appel',
    mute: 'Muet',
    camera: 'Caméra',

    // --- Contact Page ---
    contact_title: 'Contactez-nous',
    contact_sub: 'Une question ? Contactez-nous !',
    name: 'Nom',
    message: 'Message',
    send_message: 'Envoyer le message',

    // --- Help Page ---
    help_title: 'Aide et FAQ',
    help_faq_1_q: 'Comment réserver un rendez-vous ?',
    help_faq_1_a: 'Connectez-vous, allez à votre tableau de bord, cliquez sur "Trouver un médecin", sélectionnez un créneau et confirmez.',
    help_faq_2_q: 'Que faire si je perds la connexion Internet ?',
    help_faq_2_a: 'Vous pouvez toujours consulter vos rendez-vous hors ligne. Vous avez besoin d\'Internet pour démarrer un appel.',
  }
};

// ------------------------------------------------------------------
// Context & Provider
// ------------------------------------------------------------------
type LangContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LangContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('kin');

  useEffect(() => {
    const stored = localStorage.getItem('language') as Language | null;
    if (stored && Object.keys(translations).includes(stored)) {
      setLanguage(stored);
    } else {
      setLanguage('kin');
    }
  }, []);

  const t = (key: string): string => {
    const langDict = translations[language];
    const fallback = translations['en'];
    return langDict[key] || fallback[key] || key;
  };

  const setLanguageWithStorage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: setLanguageWithStorage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};

// 'use client';
// import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

// export type Language = 'kin' | 'en' | 'fre';

// // ------------------------------------------------------------------
// // Translations – all UI strings used in public pages and dashboards
// // ------------------------------------------------------------------
// const translations: Record<Language, Record<string, string>> = {
//   kin: {
//     // --- Navigation ---
//     hi: 'Muraho',
//     home: 'Ahabanza',
//     services: 'Serivisi',
//     about: 'Ibyerekeye',
//     contact: 'Twandikire',
//     login: 'Injira',
//     register: 'Iyandikishe',
//     dashboard: 'Ikibaho',
//     logout: 'Sohoka',

//     // --- Hero ---
//     hero_title: 'Ubuzima Bwiza, Kuri buriwese Aho Ari Hose',
//     hero_sub: 'Duhuza abarwayi mu Rwanda n\'abaganga b\'inzobere binyuze mu makuru, amajwi, n\'amabwiriza.',
//     hero_start: 'Tangira',
//     hero_learn: 'Menya byinshi',

//     // --- Services ---
//     services_title: 'Serivisi zacu z\'ibanze',
//     services_sub: 'Zateguwe kugira ngo zorohewe gukoreshwa.',
//     virtual_consult: 'Guhuza n\'umuganga',
//     virtual_desc: 'Hura n\'abaganga binyuze mu makuru cyangwa amajwi.',
//     smart_scheduling: 'Guteganya amasomo',
//     smart_desc: 'Teganya amasomo mu gihe nyacyo ukoresheje ububasha bw\'umuganga.',
//     chronic_care: 'Kubungabunga indwara z\'igihe',
//     chronic_desc: 'Ibyo gufata imiti n\'ubugenzuzi bw\'indwara z\'igihe.',

//     // --- About ---
//     about_title: 'Ibyerekeye Kamutwa Post Health Center',
//     about_desc1: 'Iherereye mu gice cy\'u Rwanda, intego yacu ni uguhuza abarwayi b\'intara n\'ubuvuzi bwo hejuru.',
//     about_desc2: 'Iki ikibaho kizana ubuvuzi bw\'umwihariko ku barwayi badashobora kujya kwa muganga.',
//     about_stats1: 'Barenga 5,000 abarwayi buri mwaka',
//     about_stats2: '15+ abaganga babigize umwuga',
//     about_stats3: 'Amakuru y\'ihutirwa 24/7',

//     // --- Testimonials ---
//     testimonials_title: 'Ibyo abarwayi bacu bavuga',

//     // --- Partners ---
//     partners_title: 'Bizeyeye n\'imiryango ikomeye',

//     // --- CTA ---
//     cta_title: 'Muri kumwe?',
//     cta_desc: 'Yinjiye mu barwayi bashimishijwe n\'ubuvuzi bwiza bubaturuka mu nzu.',
//     cta_btn: 'Kora konti yawe ku buntu',

//     // --- Privacy / Footer ---
//     privacy: 'Amabwiriza y\'ibanga',
//     terms: 'Amategeko',

//     // --- Common ---
//     loading: 'Birategereje...',
//     error: 'Habaye ikosa',

//     // --- Login / Auth ---
//     welcome_back: 'Murakaza neza',
//     sign_in_sub: 'Injira muri konti yawe ya Kamutwa',
//     email_address: 'Imeli',
//     password: 'Ijambo ry\'ibanga',
//     sign_in: 'Injira',
//     signing_in: 'Uri kwinjira...',
//     no_account: 'Nta konti ufite?',
//     register_free: 'Iyandikishe ubuntu',
//     login_failed: 'Imeli cyangwa ijambo ry\'ibanga ntibikwiye',

//     // --- Patient Dashboard ---
//     patient_dashboard_sub: 'Urubuga rw\'umurwayi',
//     total_appointments: 'Amakuru yose',
//     find_doctor: 'Shakisha muganga',
//     book_new_consultation: 'Andika konsiltasiyo nshya',
//     health_records: 'Amakuru y\'ubuzima',
//     view_history: 'Reba amateka yawe',
//     my_schedule: 'Gahunda yanjye',
//     upcoming_visits: 'Amaterankunga azaza',
//     upcoming_appointments: 'Amakuru azaza',
//     upcoming: 'azaza',
//     no_upcoming: 'Nta makuru azaza',
//     book_first_visit: 'Iyandikishe ubanza',
//     dr: 'Dr',
//     confirmed: 'Byemejwe',
//     pending: 'Bitegerejwe',
//     cancelled: 'Byahagaritswe',
//     completed: 'Byarangiye',
//   },

//   en: {
//     // --- Navigation ---
//     hi: 'Hi',
//     home: 'Home',
//     services: 'Services',
//     about: 'About',
//     contact: 'Contact',
//     login: 'Login',
//     register: 'Register',
//     dashboard: 'Dashboard',
//     logout: 'Logout',

//     // --- Hero ---
//     hero_title: 'Quality Healthcare, Delivered to Your Doorstep',
//     hero_sub: 'Connecting patients in rural Rwanda with trusted doctors through video, chat, and seamless appointment booking.',
//     hero_start: 'Get Started',
//     hero_learn: 'Learn More',

//     // --- Services ---
//     services_title: 'Our Core Services',
//     services_sub: 'Designed for accessibility and ease of use.',
//     virtual_consult: 'Virtual Consultations',
//     virtual_desc: 'Connect with doctors via secure video or audio calls.',
//     smart_scheduling: 'Smart Scheduling',
//     smart_desc: 'Book appointments in real-time based on doctor availability.',
//     chronic_care: 'Chronic Care Management',
//     chronic_desc: 'Medication reminders and health tracking for chronic diseases.',

//     // --- About ---
//     about_title: 'About Kamutwa Post Health Center',
//     about_desc1: 'Located in the heart of Rwanda, our mission is to bridge the healthcare gap for remote communities.',
//     about_desc2: 'This digital platform brings specialist care to patients who cannot easily travel to the clinic.',
//     about_stats1: 'Serving over 5,000 patients annually',
//     about_stats2: '15+ dedicated healthcare professionals',
//     about_stats3: '24/7 emergency response support',

//     // --- Testimonials ---
//     testimonials_title: 'What Our Patients Say',

//     // --- Partners ---
//     partners_title: 'Trusted by Leading Organizations',

//     // --- CTA ---
//     cta_title: 'Ready to Get Started?',
//     cta_desc: 'Join thousands of satisfied patients receiving quality care from home.',
//     cta_btn: 'Create Your Free Account',

//     // --- Privacy / Footer ---
//     privacy: 'Privacy Policy',
//     terms: 'Terms of Service',

//     // --- Common ---
//     loading: 'Loading...',
//     error: 'An error occurred',

//     // --- Login / Auth ---
//     welcome_back: 'Welcome Back',
//     sign_in_sub: 'Sign in to your Kamutwa account',
//     email_address: 'Email Address',
//     password: 'Password',
//     sign_in: 'Sign In',
//     signing_in: 'Signing in...',
//     no_account: "Don't have an account?",
//     register_free: 'Register free',
//     login_failed: 'Invalid email or password',

//     // --- Patient Dashboard ---
//     patient_dashboard_sub: 'Patient Dashboard',
//     total_appointments: 'Total Appointments',
//     find_doctor: 'Find a Doctor',
//     book_new_consultation: 'Book a new consultation',
//     health_records: 'Health Records',
//     view_history: 'View your history',
//     my_schedule: 'My Schedule',
//     upcoming_visits: 'Upcoming visits',
//     upcoming_appointments: 'Upcoming Appointments',
//     upcoming: 'upcoming',
//     no_upcoming: 'No upcoming appointments',
//     book_first_visit: 'Book your first visit',
//     dr: 'Dr',
//     confirmed: 'Confirmed',
//     pending: 'Pending',
//     cancelled: 'Cancelled',
//     completed: 'Completed',
//   },

//   fre: {
//     // --- Navigation ---
//     hi: 'Salut',
//     home: 'Accueil',
//     services: 'Services',
//     about: 'À propos',
//     contact: 'Contact',
//     login: 'Connexion',
//     register: 'S\'inscrire',
//     dashboard: 'Tableau de bord',
//     logout: 'Déconnexion',

//     // --- Hero ---
//     hero_title: 'Soins de qualité, livrés à votre porte',
//     hero_sub: 'Mettre en relation les patients du Rwanda rural avec des médecins de confiance par vidéo, chat et prise de rendez-vous.',
//     hero_start: 'Commencer',
//     hero_learn: 'En savoir plus',

//     // --- Services ---
//     services_title: 'Nos services de base',
//     services_sub: 'Conçus pour l\'accessibilité et la facilité d\'utilisation.',
//     virtual_consult: 'Consultations virtuelles',
//     virtual_desc: 'Connectez-vous avec des médecins par appels vidéo ou audio sécurisés.',
//     smart_scheduling: 'Planification intelligente',
//     smart_desc: 'Réservez des rendez-vous en temps réel selon la disponibilité des médecins.',
//     chronic_care: 'Gestion des maladies chroniques',
//     chronic_desc: 'Rappels de médicaments et suivi des maladies chroniques.',

//     // --- About ---
//     about_title: 'À propos du centre de santé Kamutwa',
//     about_desc1: 'Situé au cœur du Rwanda, notre mission est de combler le fossé des soins de santé pour les communautés isolées.',
//     about_desc2: 'Cette plateforme numérique apporte des soins spécialisés aux patients qui ne peuvent pas se rendre facilement à la clinique.',
//     about_stats1: 'Plus de 5 000 patients servis par an',
//     about_stats2: '15+ professionnels de santé dédiés',
//     about_stats3: 'Assistance d\'urgence 24/7',

//     // --- Testimonials ---
//     testimonials_title: 'Ce que disent nos patients',

//     // --- Partners ---
//     partners_title: 'Approuvé par les grandes organisations',

//     // --- CTA ---
//     cta_title: 'Prêt à commencer?',
//     cta_desc: 'Rejoignez des milliers de patients satisfaits recevant des soins de qualité à domicile.',
//     cta_btn: 'Créez votre compte gratuit',

//     // --- Privacy / Footer ---
//     privacy: 'Politique de confidentialité',
//     terms: 'Conditions d\'utilisation',

//     // --- Common ---
//     loading: 'Chargement...',
//     error: 'Une erreur s\'est produite',

//     // --- Login / Auth ---
//     welcome_back: 'Bienvenue',
//     sign_in_sub: 'Connectez-vous à votre compte Kamutwa',
//     email_address: 'Adresse e-mail',
//     password: 'Mot de passe',
//     sign_in: 'Se connecter',
//     signing_in: 'Connexion en cours...',
//     no_account: 'Pas de compte ?',
//     register_free: 'Inscrivez-vous gratuitement',
//     login_failed: 'Email ou mot de passe invalide',

//     // --- Patient Dashboard ---
//     patient_dashboard_sub: 'Tableau de bord patient',
//     total_appointments: 'Total des rendez-vous',
//     find_doctor: 'Trouver un médecin',
//     book_new_consultation: 'Réserver une nouvelle consultation',
//     health_records: 'Dossiers de santé',
//     view_history: 'Voir votre historique',
//     my_schedule: 'Mon emploi du temps',
//     upcoming_visits: 'Visites à venir',
//     upcoming_appointments: 'Rendez-vous à venir',
//     upcoming: 'à venir',
//     no_upcoming: 'Aucun rendez-vous à venir',
//     book_first_visit: 'Réservez votre première visite',
//     dr: 'Dr',
//     confirmed: 'Confirmé',
//     pending: 'En attente',
//     cancelled: 'Annulé',
//     completed: 'Terminé',
//   }
// };

// // ------------------------------------------------------------------
// // Context & Provider
// // ------------------------------------------------------------------
// type LangContextType = {
//   language: Language;
//   setLanguage: (lang: Language) => void;
//   t: (key: string) => string;
// };

// const LanguageContext = createContext<LangContextType | undefined>(undefined);

// export function LanguageProvider({ children }: { children: ReactNode }) {
//   const [language, setLanguage] = useState<Language>('kin');

//   useEffect(() => {
//     const stored = localStorage.getItem('language') as Language | null;
//     if (stored && Object.keys(translations).includes(stored)) {
//       setLanguage(stored);
//     } else {
//       // fallback to 'kin' (default)
//       setLanguage('kin');
//     }
//   }, []);

//   const t = (key: string): string => {
//     const langDict = translations[language];
//     const fallback = translations['en'];
//     // if key exists in current language, use it; else fallback to English; else return key
//     return langDict[key] || fallback[key] || key;
//   };

//   const setLanguageWithStorage = (lang: Language) => {
//     setLanguage(lang);
//     localStorage.setItem('language', lang);
//   };

//   return (
//     <LanguageContext.Provider value={{ language, setLanguage: setLanguageWithStorage, t }}>
//       {children}
//     </LanguageContext.Provider>
//   );
// }

// export const useLanguage = () => {
//   const ctx = useContext(LanguageContext);
//   if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
//   return ctx;
// };