'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
    en: {
        // Navigation
        'nav.dashboard': 'Dashboard',
        'nav.transportation': 'Student Transport',
        'nav.facilities': 'School Facilities',
        'nav.reports': 'Reports',
        'nav.settings': 'Settings',
        'nav.users': 'Users',
        'nav.languages': 'Languages',
        'nav.logout': 'Logout',

        // Dashboard
        'dashboard.title': 'Ministry of Education',
        'dashboard.subtitle': 'Student Transportation & School Facilities Platform',
        'dashboard.activeBuses': 'Total Active Buses',
        'dashboard.studentsTransported': 'Students Transported Today',
        'dashboard.openIssues': 'Open Maintenance Requests',
        'dashboard.facilityReadiness': 'Facility Readiness Index',
        'dashboard.criticalAlerts': 'Critical Alerts',
        'dashboard.recentActivity': 'Recent Activity',

        // Transportation
        'transport.title': 'Student Transportation',
        'transport.fleet': 'Fleet Dashboard',
        'transport.trips': 'Trip Tracking',
        'transport.drivers': 'Driver Management',
        'transport.students': 'Student Assignment',
        'transport.busStatus': 'Bus Status',
        'transport.available': 'Available',
        'transport.inTransit': 'In Transit',
        'transport.maintenance': 'Under Maintenance',
        'transport.plateNumber': 'Bus Number',
        'transport.capacity': 'Capacity',
        'transport.driver': 'Driver',
        'transport.route': 'Route',
        'transport.onTime': 'On Time',
        'transport.delayed': 'Slight Delay',
        'transport.scheduled': 'Scheduled',
        'transport.school': 'School',
        'transport.trip': 'Trip',
        'transport.departureTime': 'Departure Time',
        'transport.arrivalTime': 'Arrival Time',
        'transport.status': 'Status',

        // Facilities
        'facilities.title': 'School Facilities',
        'facilities.inventory': 'Facilities Inventory',
        'facilities.maintenance': 'Maintenance Requests',
        'facilities.compliance': 'Compliance Overview',
        'facilities.submitRequest': 'Submit Maintenance Request',
        'facilities.issueType': 'Issue Type',
        'facilities.location': 'Location',
        'facilities.priority': 'Priority',
        'facilities.status.new': 'New',
        'facilities.status.inProgress': 'In Progress',
        'facilities.status.completed': 'Completed',
        'facilities.status.scheduled': 'Scheduled',
        'facilities.priority.normal': 'Normal',
        'facilities.priority.medium': 'Medium',
        'facilities.priority.high': 'High',
        'facilities.priority.critical': 'Critical',

        // Common
        'common.view': 'View Details',
        'common.edit': 'Edit',
        'common.delete': 'Delete',
        'common.save': 'Save',
        'common.cancel': 'Cancel',
        'common.submit': 'Submit',
        'common.search': 'Search',
        'common.filter': 'Filter',
        'common.export': 'Export',
        'common.comingSoon': 'Coming Soon',
        'common.total': 'Total',
        'common.status': 'Status',
        'common.date': 'Date',
        'common.actions': 'Actions',
        'common.back': 'Back',
        'common.next': 'Next',
        'common.phone': 'Phone',
        'transport.licenseExpiry': 'License Expiry',
    },
    ar: {
        // Navigation
        'nav.dashboard': 'لوحة التحكم',
        'nav.transportation': 'النقل الطلابي',
        'nav.facilities': 'مرافق المدارس',
        'nav.reports': 'التقارير',
        'nav.settings': 'الإعدادات',
        'nav.users': 'المستخدمون',
        'nav.languages': 'اللغات',
        'nav.logout': 'تسجيل الخروج',

        // Dashboard
        'dashboard.title': 'وزارة التربية والتعليم',
        'dashboard.subtitle': 'منصة النقل الطلابي ومرافق المدارس',
        'dashboard.activeBuses': 'إجمالي الحافلات النشطة',
        'dashboard.studentsTransported': 'الطلاب المنقولون اليوم',
        'dashboard.openIssues': 'بلاغات صيانة مفتوحة',
        'dashboard.facilityReadiness': 'مؤشر جاهزية المرافق',
        'dashboard.criticalAlerts': 'تنبيهات حرجة',
        'dashboard.recentActivity': 'النشاط الأخير',

        // Transportation
        'transport.title': 'النقل الطلابي',
        'transport.fleet': 'لوحة الأسطول',
        'transport.trips': 'تتبع الرحلات',
        'transport.drivers': 'إدارة السائقين',
        'transport.students': 'تعيين الطلاب',
        'transport.busStatus': 'حالة الحافلة',
        'transport.available': 'متاحة',
        'transport.inTransit': 'في الطريق',
        'transport.maintenance': 'قيد الصيانة',
        'transport.plateNumber': 'رقم الحافلة',
        'transport.capacity': 'السعة',
        'transport.driver': 'السائق',
        'transport.route': 'المسار',
        'transport.onTime': 'في الوقت',
        'transport.delayed': 'تأخير بسيط',
        'transport.scheduled': 'مجدولة',
        'transport.school': 'المدرسة',
        'transport.trip': 'الرحلة',
        'transport.departureTime': 'وقت الانطلاق',
        'transport.arrivalTime': 'وقت الوصول',
        'transport.status': 'الحالة',

        // Facilities
        'facilities.title': 'مرافق المدارس',
        'facilities.inventory': 'جرد المرافق',
        'facilities.maintenance': 'طلبات الصيانة',
        'facilities.compliance': 'نظرة عامة على الامتثال',
        'facilities.submitRequest': 'تقديم طلب صيانة',
        'facilities.issueType': 'نوع البلاغ',
        'facilities.location': 'الموقع',
        'facilities.priority': 'درجة الأهمية',
        'facilities.status.new': 'جديد',
        'facilities.status.inProgress': 'جارٍ التنفيذ',
        'facilities.status.completed': 'مكتمل',
        'facilities.status.scheduled': 'قيد الجدولة',
        'facilities.priority.normal': 'عادي',
        'facilities.priority.medium': 'متوسط',
        'facilities.priority.high': 'عالي',
        'facilities.priority.critical': 'حرج',

        // Common
        'common.view': 'عرض التفاصيل',
        'common.edit': 'تعديل',
        'common.delete': 'حذف',
        'common.save': 'حفظ',
        'common.cancel': 'إلغاء',
        'common.submit': 'إرسال',
        'common.search': 'بحث',
        'common.filter': 'تصفية',
        'common.export': 'تصدير',
        'common.comingSoon': 'قريباً',
        'common.total': 'المجموع',
        'common.status': 'الحالة',
        'common.date': 'التاريخ',
        'common.actions': 'الإجراءات',
        'common.back': 'رجوع',
        'common.next': 'التالي',
        'common.phone': 'رقم الهاتف',
        'transport.licenseExpiry': 'انتهاء الرخصة',
    },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<Language>('ar');

    useEffect(() => {
        // Set document direction based on language
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = language;
    }, [language]);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem('language', lang);
    };

    const t = (key: string): string => {
        return translations[language][key as keyof typeof translations.en] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
