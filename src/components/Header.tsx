'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { mockAlerts } from '@/lib/mockData';

export default function Header() {
    const { t, language } = useLanguage();
    const [currentDate, setCurrentDate] = useState('');
    const [showNotifications, setShowNotifications] = useState(false);
    const [unreadCount, setUnreadCount] = useState(mockAlerts.length);
    const notificationRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setCurrentDate(new Date().toLocaleDateString(language === 'ar' ? 'ar-AE' : 'en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }));

        const handleClickOutside = (event: MouseEvent) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setShowNotifications(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [language]);

    const handleMarkAsRead = () => {
        setUnreadCount(0);
        setShowNotifications(false);
    };

    const getAlertIcon = (type: string) => {
        switch (type) {
            case 'critical': return '🚨';
            case 'warning': return '⚠️';
            default: return 'ℹ️';
        }
    };

    return (
        <header className="sticky top-0 z-30 mb-8 mt-8 md:mt-10">
            <div className="container mx-auto px-4 md:px-8 lg:px-12">
                <div className="glass-panel rounded-2xl px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                                {t('dashboard.title')}
                            </h1>
                            <p className="text-sm text-gray-500 mt-1 font-medium flex items-center gap-2">
                                <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                {currentDate}
                            </p>
                        </div>

                        <div className="flex items-center space-x-4 rtl:space-x-reverse">
                            {/* Search Bar (Hidden on mobile) */}
                            <div className="hidden md:block relative">
                                <input
                                    type="text"
                                    placeholder={t('common.search')}
                                    className="pl-10 pr-4 py-2 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 w-64 text-sm transition-all"
                                />
                                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5 rtl:left-auto rtl:right-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>

                            {/* Notifications */}
                            <div className="relative" ref={notificationRef}>
                                <button
                                    onClick={() => setShowNotifications(!showNotifications)}
                                    className="relative p-2.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                    </svg>
                                    {unreadCount > 0 && (
                                        <span className="absolute top-2 right-2 rtl:right-auto rtl:left-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white shadow-sm animate-bounce"></span>
                                    )}
                                </button>

                                {showNotifications && (
                                    <div className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-fadeIn">
                                        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                                            <h3 className="font-bold text-gray-900">{language === 'ar' ? 'الإشعارات' : 'Notifications'}</h3>
                                            {unreadCount > 0 && (
                                                <button
                                                    onClick={handleMarkAsRead}
                                                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
                                                >
                                                    {language === 'ar' ? 'تحديد الكل كمقروء' : 'Mark all as read'}
                                                </button>
                                            )}
                                        </div>
                                        <div className="max-h-96 overflow-y-auto">
                                            {mockAlerts.length > 0 ? (
                                                mockAlerts.map((alert) => (
                                                    <div key={alert.id} className="p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                                        <div className="flex gap-3">
                                                            <span className="text-xl">{getAlertIcon(alert.type)}</span>
                                                            <div>
                                                                <p className="font-bold text-gray-900 text-sm">
                                                                    {language === 'ar' ? alert.titleAr : alert.title}
                                                                </p>
                                                                <p className="text-xs text-gray-500 mt-1">
                                                                    {language === 'ar' ? alert.messageAr : alert.message}
                                                                </p>
                                                                <p className="text-[10px] text-gray-400 mt-2">
                                                                    {new Date(alert.timestamp).toLocaleTimeString(language === 'ar' ? 'ar-AE' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="p-8 text-center text-gray-500 text-sm">
                                                    {language === 'ar' ? 'لا توجد إشعارات جديدة' : 'No new notifications'}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* User Profile */}
                            <div className="flex items-center space-x-4 rtl:space-x-reverse pl-6 rtl:pl-0 rtl:pr-6 border-l rtl:border-l-0 rtl:border-r border-gray-200">
                                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-200 ring-2 ring-white">
                                    A
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
