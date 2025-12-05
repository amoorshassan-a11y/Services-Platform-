'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { mockDashboardStats, mockAlerts } from '@/lib/mockData';

export default function DashboardPage() {
    const { t, language } = useLanguage();
    const router = useRouter();
    const stats = mockDashboardStats;

    const statCards = [
        {
            title: t('dashboard.activeBuses'),
            value: stats.transportation.activeBuses,
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
            ),
            color: 'from-blue-500 to-indigo-600',
            iconColor: 'text-indigo-600',
            bgIcon: 'bg-indigo-50',
            link: '/transportation',
        },
        {
            title: t('dashboard.studentsTransported'),
            value: stats.transportation.studentsTransported,
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            ),
            color: 'from-emerald-500 to-teal-600',
            iconColor: 'text-emerald-600',
            bgIcon: 'bg-emerald-50',
            link: '/transportation',
        },
        {
            title: t('dashboard.openIssues'),
            value: stats.facilities.openIssues,
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            ),
            color: 'from-amber-500 to-orange-600',
            iconColor: 'text-amber-600',
            bgIcon: 'bg-amber-50',
            link: '/facilities',
        },
        {
            title: t('dashboard.facilityReadiness'),
            value: `${stats.facilities.readinessScore}%`,
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            color: 'from-violet-500 to-purple-600',
            iconColor: 'text-violet-600',
            bgIcon: 'bg-violet-50',
            link: '/facilities',
        },
    ];

    return (
        <div className="space-y-8 animate-fadeIn pb-8">
            {/* Hero Section */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 to-violet-900 p-10 text-white shadow-2xl">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-indigo-500 opacity-20 rounded-full blur-3xl"></div>

                <div className="relative z-10">
                    <h2 className="text-4xl font-bold mb-4 tracking-tight leading-tight">{t('dashboard.subtitle')}</h2>
                    <p className="text-indigo-100 text-lg max-w-2xl leading-relaxed opacity-90">
                        {language === 'ar'
                            ? 'نظام المراقبة والإدارة الفوري لعمليات وزارة التربية والتعليم. تتبع حالة الأسطول، صيانة المرافق، والتنبيهات الحرجة في مكان واحد.'
                            : 'Real-time monitoring and management system for Ministry of Education operations. Track fleet status, facility maintenance, and critical alerts in one place.'}
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((card, index) => (
                    <div
                        key={index}
                        onClick={() => router.push(card.link)}
                        className="glass-card p-6 cursor-pointer group hover:shadow-2xl hover:scale-105 transition-all duration-300"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-2xl ${card.bgIcon} ${card.iconColor} transition-transform group-hover:scale-110 duration-300 shadow-sm`}>
                                {card.icon}
                            </div>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full bg-gray-50 text-gray-500 border border-gray-100`}>
                                +2.5%
                            </span>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">{card.title}</p>
                            <h3 className="text-3xl font-bold text-gray-900 tracking-tight">{card.value}</h3>
                        </div>
                        <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl`}></div>
                    </div>
                ))}
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Transportation Overview */}
                <div className="glass-card p-6">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">{t('transport.title')}</h3>
                            <p className="text-sm text-gray-500 mt-1">{t('dashboard.recentActivity')}</p>
                        </div>
                        <span className="badge badge-info">{t('common.date')}</span>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-5 bg-white/50 border border-gray-100 rounded-2xl hover:bg-white transition-colors">
                            <div className="flex items-center space-x-4 rtl:space-x-reverse">
                                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">{t('transport.onTime')}</p>
                                    <p className="text-sm text-gray-500">{t('facilities.status.completed')}</p>
                                </div>
                            </div>
                            <span className="text-2xl font-bold text-gray-900">{stats.transportation.onTimeTrips}</span>
                        </div>

                        <div className="flex items-center justify-between p-5 bg-white/50 border border-gray-100 rounded-2xl hover:bg-white transition-colors">
                            <div className="flex items-center space-x-4 rtl:space-x-reverse">
                                <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center text-rose-600">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">{t('transport.delayed')}</p>
                                    <p className="text-sm text-gray-500">{t('facilities.priority.high')}</p>
                                </div>
                            </div>
                            <span className="text-2xl font-bold text-gray-900">{stats.transportation.delayedTrips}</span>
                        </div>

                        <div className="flex items-center justify-between p-5 bg-white/50 border border-gray-100 rounded-2xl hover:bg-white transition-colors">
                            <div className="flex items-center space-x-4 rtl:space-x-reverse">
                                <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">{t('transport.maintenance')}</p>
                                    <p className="text-sm text-gray-500">{t('facilities.status.scheduled')}</p>
                                </div>
                            </div>
                            <span className="text-2xl font-bold text-gray-900">{stats.transportation.maintenanceDue}</span>
                        </div>
                    </div>
                </div>

                {/* Facilities Overview */}
                <div className="glass-card p-6">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">{t('facilities.title')}</h3>
                            <p className="text-sm text-gray-500 mt-1">{t('facilities.compliance')}</p>
                        </div>
                        <span className="badge badge-success">{t('transport.available')}</span>
                    </div>

                    <div className="space-y-6">
                        {/* Readiness Score Circle */}
                        <div className="flex items-center justify-center p-8 bg-gradient-to-br from-indigo-50/50 to-violet-50/50 rounded-2xl border border-indigo-50">
                            <div className="text-center">
                                <div className="relative inline-flex items-center justify-center">
                                    <svg className="w-40 h-40 transform -rotate-90">
                                        <circle
                                            cx="80"
                                            cy="80"
                                            r="70"
                                            stroke="currentColor"
                                            strokeWidth="10"
                                            fill="none"
                                            className="text-gray-200"
                                        />
                                        <circle
                                            cx="80"
                                            cy="80"
                                            r="70"
                                            stroke="currentColor"
                                            strokeWidth="10"
                                            fill="none"
                                            strokeDasharray={`${2 * Math.PI * 70}`}
                                            strokeDashoffset={`${2 * Math.PI * 70 * (1 - stats.facilities.readinessScore / 100)}`}
                                            className="text-indigo-600"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    <div className="absolute flex flex-col items-center">
                                        <span className="text-5xl font-bold text-gray-900 tracking-tighter">{stats.facilities.readinessScore}%</span>
                                        <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mt-1">{t('dashboard.facilityReadiness')}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Facility Stats */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-50 rounded-xl text-center border border-gray-100 hover:border-indigo-200 transition-colors">
                                <p className="text-2xl font-bold text-gray-900">{stats.facilities.totalFacilities}</p>
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-1">{t('common.total')}</p>
                            </div>
                            <div className="p-4 bg-emerald-50 rounded-xl text-center border border-emerald-100">
                                <p className="text-2xl font-bold text-emerald-700">{stats.facilities.operationalFacilities}</p>
                                <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mt-1">{t('transport.available')}</p>
                            </div>
                            <div className="p-4 bg-amber-50 rounded-xl text-center border border-amber-100">
                                <p className="text-2xl font-bold text-amber-700">{stats.facilities.openIssues}</p>
                                <p className="text-xs font-semibold text-amber-600 uppercase tracking-wider mt-1">{t('facilities.maintenance')}</p>
                            </div>
                            <div className="p-4 bg-rose-50 rounded-xl text-center border border-rose-100">
                                <p className="text-2xl font-bold text-rose-700">{stats.facilities.criticalIssues}</p>
                                <p className="text-xs font-semibold text-rose-600 uppercase tracking-wider mt-1">{t('facilities.priority.critical')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Critical Alerts */}
            <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900">{t('dashboard.criticalAlerts')}</h3>
                        <p className="text-sm text-gray-500 mt-1">{t('dashboard.recentActivity')}</p>
                    </div>
                    <span className="badge badge-error animate-pulse">{mockAlerts.filter(a => a.type === 'critical').length} {t('facilities.priority.critical')}</span>
                </div>

                <div className="space-y-3">
                    {mockAlerts.slice(0, 4).map((alert) => (
                        <div
                            key={alert.id}
                            className={`p-5 rounded-xl border-l-4 rtl:border-l-0 rtl:border-r-4 transition-all hover:translate-x-1 rtl:hover:-translate-x-1 ${alert.type === 'critical'
                                ? 'bg-rose-50 border-rose-500'
                                : alert.type === 'warning'
                                    ? 'bg-amber-50 border-amber-500'
                                    : 'bg-blue-50 border-blue-500'
                                }`}
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center space-x-2 rtl:space-x-reverse mb-2">
                                        <span className={`badge ${alert.type === 'critical' ? 'badge-error' :
                                            alert.type === 'warning' ? 'badge-warning' : 'badge-info'
                                            }`}>
                                            {alert.type === 'critical' ? t('facilities.priority.critical') :
                                                alert.type === 'warning' ? t('facilities.priority.medium') : t('facilities.priority.normal')}
                                        </span>
                                        <span className="text-xs font-medium text-gray-500">
                                            {new Date(alert.timestamp).toLocaleString(language === 'ar' ? 'ar-AE' : 'en-US')}
                                        </span>
                                    </div>
                                    <h4 className="font-bold text-gray-900">
                                        {language === 'ar' ? alert.titleAr : alert.title}
                                    </h4>
                                    <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                                        {language === 'ar' ? alert.messageAr : alert.message}
                                    </p>
                                </div>
                                <button className="btn-secondary text-xs py-2 px-4 ml-4 rtl:ml-0 rtl:mr-4 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg">
                                    {t('common.view')}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
