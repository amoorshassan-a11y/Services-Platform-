'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { mockFacilities, mockMaintenanceRequests, mockAssets } from '@/lib/mockData';

export default function FacilitiesPage() {
    const { t, language } = useLanguage();
    const [activeTab, setActiveTab] = useState<'city-view' | 'inventory' | 'maintenance' | 'compliance'>('city-view');
    const [showRequestForm, setShowRequestForm] = useState(false);
    const [selectedRegion, setSelectedRegion] = useState<string>('all');

    const tabs = [
        { id: 'city-view' as const, name: language === 'ar' ? 'نظرة عامة على المدينة' : 'City Overview', icon: '🏙️' },
        { id: 'inventory' as const, name: t('facilities.inventory'), icon: '🏢' },
        { id: 'maintenance' as const, name: t('facilities.maintenance'), icon: '🔧' },
        { id: 'compliance' as const, name: t('facilities.compliance'), icon: '✅' },
    ];

    const regions = Array.from(new Set(mockFacilities.map(f => language === 'ar' ? f.regionAr : f.region))).filter(Boolean);

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'operational':
                return <span className="badge badge-success">{t('transport.available')}</span>;
            case 'maintenance':
                return <span className="badge badge-warning">{t('transport.maintenance')}</span>;
            case 'closed':
                return <span className="badge badge-error">{t('facilities.priority.critical')}</span>;
            default:
                return <span className="badge badge-neutral">{status}</span>;
        }
    };

    const getMaintenanceStatusBadge = (status: string) => {
        switch (status) {
            case 'new':
                return <span className="badge badge-info">{t('facilities.status.new')}</span>;
            case 'in-progress':
                return <span className="badge badge-warning">{t('facilities.status.inProgress')}</span>;
            case 'completed':
                return <span className="badge badge-success">{t('facilities.status.completed')}</span>;
            default:
                return <span className="badge badge-neutral">{status}</span>;
        }
    };

    const getPriorityBadge = (priority: string) => {
        switch (priority) {
            case 'critical':
                return <span className="badge badge-error">{t('facilities.priority.critical')}</span>;
            case 'high':
                return <span className="badge bg-orange-100 text-orange-800 border border-orange-200">{t('facilities.priority.high')}</span>;
            case 'medium':
                return <span className="badge badge-warning">{t('facilities.priority.medium')}</span>;
            case 'low':
                return <span className="badge badge-neutral">{t('facilities.priority.normal')}</span>;
            default:
                return <span className="badge badge-neutral">{priority}</span>;
        }
    };

    const filteredFacilities = selectedRegion === 'all'
        ? mockFacilities
        : mockFacilities.filter(f => (language === 'ar' ? f.regionAr : f.region) === selectedRegion);

    return (
        <div className="space-y-12 animate-fadeIn pb-12">
            {/* Page Header */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 to-indigo-700 p-10 text-white shadow-2xl">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-purple-400 opacity-20 rounded-full blur-3xl"></div>

                <div className="relative z-10">
                    <h2 className="text-4xl font-bold mb-4 tracking-tight leading-tight">{t('facilities.title')}</h2>
                    <p className="text-purple-100 text-lg max-w-2xl leading-relaxed opacity-90">
                        {language === 'ar'
                            ? 'نظام إدارة المرافق الشامل وتتبع الصيانة عبر المدينة. ضمان بيئة تعليمية آمنة وجاهزة.'
                            : 'Comprehensive city-wide facility management and maintenance tracking. Ensuring a safe and ready learning environment.'}
                    </p>
                </div>
            </div>

            {/* Tabs */}
            <div className="glass-panel p-2 rounded-2xl">
                <div className="flex space-x-2 rtl:space-x-reverse overflow-x-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center space-x-2 rtl:space-x-reverse ${activeTab === tab.id
                                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg transform scale-105'
                                : 'text-gray-600 hover:bg-white/50 hover:text-purple-600'
                                }`}
                        >
                            <span className="text-xl">{tab.icon}</span>
                            <span>{tab.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* City View */}
            {activeTab === 'city-view' && (
                <div className="space-y-10">
                    {/* City Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="glass-card p-6 bg-gradient-to-br from-indigo-50/50 to-indigo-100/50 border-indigo-100">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-indigo-800 uppercase tracking-wide mb-1">{language === 'ar' ? 'المناطق المغطاة' : 'Regions Covered'}</p>
                                    <p className="text-3xl font-bold text-indigo-900">{regions.length}</p>
                                </div>
                                <div className="text-4xl">🗺️</div>
                            </div>
                        </div>
                        <div className="glass-card p-6 bg-gradient-to-br from-emerald-50/50 to-emerald-100/50 border-emerald-100">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-emerald-800 uppercase tracking-wide mb-1">{t('transport.available')}</p>
                                    <p className="text-3xl font-bold text-emerald-900">
                                        {mockFacilities.filter(f => f.status === 'operational').length} / {mockFacilities.length}
                                    </p>
                                </div>
                                <div className="text-4xl">✅</div>
                            </div>
                        </div>
                        <div className="glass-card p-6 bg-gradient-to-br from-amber-50/50 to-amber-100/50 border-amber-100">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-amber-800 uppercase tracking-wide mb-1">{t('transport.maintenance')}</p>
                                    <p className="text-3xl font-bold text-amber-900">
                                        {mockFacilities.filter(f => f.status === 'maintenance').length}
                                    </p>
                                </div>
                                <div className="text-4xl">🔧</div>
                            </div>
                        </div>
                    </div>

                    {/* Regional Distribution */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {regions.map((region) => {
                            const regionFacilities = mockFacilities.filter(f => (language === 'ar' ? f.regionAr : f.region) === region);
                            const operationalCount = regionFacilities.filter(f => f.status === 'operational').length;
                            const maintenanceCount = regionFacilities.filter(f => f.status === 'maintenance').length;

                            return (
                                <div key={region as string} className="glass-card p-6 hover:shadow-xl transition-all duration-300 group">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">{region}</h3>
                                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">
                                            {regionFacilities.length} {language === 'ar' ? 'مرافق' : 'Facilities'}
                                        </span>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600">{t('transport.available')}</span>
                                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${(operationalCount / regionFacilities.length) * 100}%` }}></div>
                                                </div>
                                                <span className="font-bold text-gray-900">{operationalCount}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600">{t('transport.maintenance')}</span>
                                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                                    <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${(maintenanceCount / regionFacilities.length) * 100}%` }}></div>
                                                </div>
                                                <span className="font-bold text-gray-900">{maintenanceCount}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-6 pt-4 border-t border-gray-100">
                                        <button
                                            onClick={() => {
                                                setSelectedRegion(region as string);
                                                setActiveTab('inventory');
                                            }}
                                            className="w-full py-2 bg-gray-50 hover:bg-purple-50 text-gray-600 hover:text-purple-700 rounded-xl font-bold text-sm transition-colors"
                                        >
                                            {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Facilities Inventory */}
            {activeTab === 'inventory' && (
                <div className="space-y-10">
                    {/* Filters */}
                    <div className="glass-panel p-4 rounded-2xl flex flex-wrap gap-4 items-center">
                        <span className="font-bold text-gray-700 ml-2">{t('common.filter')}:</span>
                        <button
                            onClick={() => setSelectedRegion('all')}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${selectedRegion === 'all' ? 'bg-purple-600 text-white shadow-md' : 'bg-white/50 text-gray-600 hover:bg-white'}`}
                        >
                            {language === 'ar' ? 'الكل' : 'All'}
                        </button>
                        {regions.map(region => (
                            <button
                                key={region as string}
                                onClick={() => setSelectedRegion(region as string)}
                                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${selectedRegion === region ? 'bg-purple-600 text-white shadow-md' : 'bg-white/50 text-gray-600 hover:bg-white'}`}
                            >
                                {region}
                            </button>
                        ))}
                    </div>

                    {/* Facilities Grid */}
                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-2xl font-bold text-gray-900">{t('facilities.inventory')}</h3>
                            <button className="btn-primary flex items-center space-x-2 rtl:space-x-reverse">
                                <span>+</span>
                                <span>{t('common.actions')}</span>
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {filteredFacilities.map((facility) => {
                                const facilityAssets = mockAssets.filter(a => a.facilityId === facility.id);

                                return (
                                    <div
                                        key={facility.id}
                                        className="border border-gray-100 rounded-2xl p-6 hover:shadow-xl hover:border-purple-200 transition-all duration-300 bg-white/60"
                                    >
                                        <div className="flex items-start justify-between mb-6">
                                            <div className="flex-1">
                                                <h4 className="text-xl font-bold text-gray-900 mb-1">{language === 'ar' ? facility.nameAr : facility.name}</h4>
                                                <p className="text-sm text-gray-500 font-medium">{facility.school}</p>
                                                <span className="inline-block mt-2 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg font-bold">
                                                    📍 {language === 'ar' ? facility.regionAr : facility.region}
                                                </span>
                                            </div>
                                            {getStatusBadge(facility.status)}
                                        </div>

                                        <div className="space-y-3 text-sm mb-6 bg-white/50 p-4 rounded-xl border border-gray-50">
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-500 font-medium">{t('facilities.issueType')}</span>
                                                <span className="font-bold text-gray-900 capitalize">{facility.type}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-500 font-medium">{t('facilities.location')}</span>
                                                <span className="font-bold text-gray-900">{facility.area} m²</span>
                                            </div>
                                            {facility.capacity && (
                                                <div className="flex justify-between items-center">
                                                    <span className="text-gray-500 font-medium">{t('transport.capacity')}</span>
                                                    <span className="font-bold text-gray-900">{facility.capacity}</span>
                                                </div>
                                            )}
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-500 font-medium">{t('common.date')}</span>
                                                <span className="font-bold text-gray-900">
                                                    {facility.lastInspection ? new Date(facility.lastInspection).toLocaleDateString(language === 'ar' ? 'ar-AE' : 'en-US') : '-'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                                                {t('facilities.inventory')}: {facilityAssets.length}
                                            </p>
                                            <div className="flex space-x-2 rtl:space-x-reverse">
                                                <button className="text-indigo-600 hover:text-indigo-800 font-bold text-sm bg-indigo-50 hover:bg-indigo-100 py-2 px-4 rounded-lg transition-colors">
                                                    {t('common.view')}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* Maintenance Requests */}
            {activeTab === 'maintenance' && (
                <div className="space-y-10">
                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="glass-card p-6 bg-gradient-to-br from-blue-50/50 to-blue-100/50 border-blue-100">
                            <div className="text-center">
                                <p className="text-sm font-bold text-blue-800 uppercase tracking-wide mb-2">{t('common.total')}</p>
                                <p className="text-4xl font-bold text-blue-900">{mockMaintenanceRequests.length}</p>
                            </div>
                        </div>

                        <div className="glass-card p-6 bg-gradient-to-br from-amber-50/50 to-amber-100/50 border-amber-100">
                            <div className="text-center">
                                <p className="text-sm font-bold text-amber-800 uppercase tracking-wide mb-2">{t('facilities.status.new')}</p>
                                <p className="text-4xl font-bold text-amber-900">
                                    {mockMaintenanceRequests.filter(r => r.status === 'new').length}
                                </p>
                            </div>
                        </div>

                        <div className="glass-card p-6 bg-gradient-to-br from-orange-50/50 to-orange-100/50 border-orange-100">
                            <div className="text-center">
                                <p className="text-sm font-bold text-orange-800 uppercase tracking-wide mb-2">{t('facilities.status.inProgress')}</p>
                                <p className="text-4xl font-bold text-orange-900">
                                    {mockMaintenanceRequests.filter(r => r.status === 'in-progress').length}
                                </p>
                            </div>
                        </div>

                        <div className="glass-card p-6 bg-gradient-to-br from-rose-50/50 to-rose-100/50 border-rose-100">
                            <div className="text-center">
                                <p className="text-sm font-bold text-rose-800 uppercase tracking-wide mb-2">{t('facilities.priority.critical')}</p>
                                <p className="text-4xl font-bold text-rose-900">
                                    {mockMaintenanceRequests.filter(r => r.priority === 'critical').length}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Request Form Toggle */}
                    <div className="glass-card border-2 border-purple-100 bg-gradient-to-r from-purple-50/30 to-blue-50/30 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-1">{t('facilities.submitRequest')}</h3>
                                <p className="text-sm text-gray-600">{language === 'ar' ? 'الإبلاغ عن مشاكل المرافق أو طلب الصيانة' : 'Report facility issues or request maintenance'}</p>
                            </div>
                            <button
                                onClick={() => setShowRequestForm(!showRequestForm)}
                                className="btn-primary"
                            >
                                {showRequestForm ? t('common.cancel') : t('facilities.status.new')}
                            </button>
                        </div>

                        {showRequestForm && (
                            <div className="mt-8 pt-8 border-t border-purple-100 animate-fadeIn">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">{t('facilities.issueType')}</label>
                                        <input type="text" className="input-field" placeholder={t('facilities.issueType')} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">{t('facilities.priority')}</label>
                                        <select className="input-field">
                                            <option>{t('facilities.priority.normal')}</option>
                                            <option>{t('facilities.priority.medium')}</option>
                                            <option>{t('facilities.priority.high')}</option>
                                            <option>{t('facilities.priority.critical')}</option>
                                        </select>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-bold text-gray-700 mb-2">{t('common.view')}</label>
                                        <textarea className="input-field" rows={4} placeholder="..."></textarea>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">{t('facilities.title')}</label>
                                        <select className="input-field">
                                            {mockFacilities.map(f => (
                                                <option key={f.id} value={f.id}>{language === 'ar' ? f.nameAr : f.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">{t('transport.school')}</label>
                                        <input type="text" className="input-field" placeholder={t('transport.school')} />
                                    </div>
                                </div>
                                <div className="flex justify-end space-x-3 rtl:space-x-reverse mt-8">
                                    <button onClick={() => setShowRequestForm(false)} className="px-6 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold hover:bg-gray-50 transition-colors">
                                        {t('common.cancel')}
                                    </button>
                                    <button className="btn-primary">
                                        {t('common.submit')}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Requests List */}
                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-2xl font-bold text-gray-900">{t('facilities.maintenance')}</h3>
                            <div className="flex space-x-3 rtl:space-x-reverse">
                                <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 font-medium transition-colors">
                                    {t('common.filter')}
                                </button>
                                <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 font-medium transition-colors">
                                    {t('common.export')}
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {mockMaintenanceRequests.map((request) => (
                                <div
                                    key={request.id}
                                    className={`border rounded-2xl p-6 ${request.priority === 'critical'
                                        ? 'border-rose-200 bg-rose-50/50'
                                        : request.priority === 'high'
                                            ? 'border-orange-200 bg-orange-50/50'
                                            : 'border-gray-100 bg-white/60'
                                        } hover:shadow-lg transition-all duration-300`}
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-3 rtl:space-x-reverse mb-2">
                                                <h4 className="text-lg font-bold text-gray-900">
                                                    {language === 'ar' ? request.titleAr : request.title}
                                                </h4>
                                                {getPriorityBadge(request.priority)}
                                                {getMaintenanceStatusBadge(request.status)}
                                            </div>
                                            <p className="text-sm text-gray-600 leading-relaxed">
                                                {language === 'ar' ? request.descriptionAr : request.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-white/60 rounded-xl border border-gray-50/50">
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{t('transport.school')}</p>
                                            <p className="font-bold text-gray-900 text-sm">{request.school}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{t('common.date')}</p>
                                            <p className="font-bold text-gray-900 text-sm">
                                                {new Date(request.reportedDate).toLocaleDateString(language === 'ar' ? 'ar-AE' : 'en-US')}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{t('transport.driver')}</p>
                                            <p className="font-bold text-gray-900 text-sm">{request.assignedTo || '-'}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{t('facilities.status.completed')}</p>
                                            <p className="font-bold text-gray-900 text-sm">
                                                {request.completedDate ? new Date(request.completedDate).toLocaleDateString(language === 'ar' ? 'ar-AE' : 'en-US') : '-'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex justify-end space-x-3 rtl:space-x-reverse">
                                        <button className="text-indigo-600 hover:text-indigo-800 font-bold text-sm bg-indigo-50 hover:bg-indigo-100 py-2 px-4 rounded-lg transition-colors">
                                            {t('common.view')}
                                        </button>
                                        {request.status !== 'completed' && (
                                            <button className="btn-primary text-sm py-2 px-4">
                                                {t('common.edit')}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Compliance Overview */}
            {activeTab === 'compliance' && (
                <div className="space-y-10">
                    {/* Overall Readiness */}
                    <div className="glass-card bg-gradient-to-br from-purple-600 to-indigo-700 text-white p-0 overflow-hidden border-none">
                        <div className="relative p-10 text-center">
                            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl"></div>
                            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-purple-400 opacity-20 rounded-full blur-3xl"></div>

                            <h3 className="text-2xl font-bold mb-8 relative z-10">{t('facilities.compliance')}</h3>
                            <div className="flex flex-col md:flex-row items-center justify-center gap-12 relative z-10">
                                <div>
                                    <p className="text-8xl font-bold tracking-tighter">87%</p>
                                    <p className="text-purple-200 mt-2 font-medium text-lg">{t('dashboard.facilityReadiness')}</p>
                                </div>
                                <div className="text-right rtl:text-right ltr:text-left space-y-4 bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                                        <div className="w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.6)]"></div>
                                        <span className="font-bold">22 {t('transport.available')}</span>
                                    </div>
                                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                                        <div className="w-3 h-3 bg-amber-400 rounded-full shadow-[0_0_10px_rgba(251,191,36,0.6)]"></div>
                                        <span className="font-bold">2 {t('transport.maintenance')}</span>
                                    </div>
                                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                                        <div className="w-3 h-3 bg-rose-400 rounded-full shadow-[0_0_10px_rgba(251,113,133,0.6)]"></div>
                                        <span className="font-bold">2 {t('facilities.priority.critical')}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* School-wise Readiness */}
                    <div className="glass-card p-6">
                        <h3 className="text-2xl font-bold text-gray-900 mb-8">{t('facilities.compliance')}</h3>

                        <div className="space-y-6">
                            {['Dubai International School', 'Emirates National School'].map((school, index) => {
                                const score = index === 0 ? 92 : 82;
                                const issues = index === 0 ? 2 : 3;

                                return (
                                    <div key={school} className="border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:border-purple-100 transition-all bg-white/60">
                                        <div className="flex items-center justify-between mb-6">
                                            <h4 className="text-lg font-bold text-gray-900">{school}</h4>
                                            <span className={`px-3 py-1 rounded-lg text-sm font-bold ${score >= 90 ? 'bg-emerald-100 text-emerald-700' : score >= 80 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>
                                                {score}% {t('facilities.status.completed')}
                                            </span>
                                        </div>

                                        <div className="mb-6">
                                            <div className="flex justify-between text-sm mb-2 font-medium">
                                                <span className="text-gray-600">{t('dashboard.facilityReadiness')}</span>
                                                <span className="font-bold text-gray-900">{score}%</span>
                                            </div>
                                            <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                                                <div
                                                    className={`h-3 rounded-full ${score >= 90 ? 'bg-emerald-500' : score >= 80 ? 'bg-amber-500' : 'bg-rose-500'}`}
                                                    style={{ width: `${score}%` }}
                                                ></div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-3 gap-4 text-center">
                                            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                                                <p className="text-2xl font-bold text-emerald-600">
                                                    {mockFacilities.filter(f => f.school === school && f.status === 'operational').length}
                                                </p>
                                                <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide mt-1">{t('transport.available')}</p>
                                            </div>
                                            <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                                                <p className="text-2xl font-bold text-amber-600">{issues}</p>
                                                <p className="text-xs font-bold text-amber-700 uppercase tracking-wide mt-1">{t('facilities.maintenance')}</p>
                                            </div>
                                            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                                                <p className="text-2xl font-bold text-blue-600">
                                                    {mockAssets.filter(a => a.school === school).length}
                                                </p>
                                                <p className="text-xs font-bold text-blue-700 uppercase tracking-wide mt-1">{t('facilities.inventory')}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
