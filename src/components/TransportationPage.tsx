'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { mockBuses, mockDrivers, mockTrips, mockStudents } from '@/lib/mockData';
import DetailsModal from './DetailsModal';

export default function TransportationPage() {
    const { t, language } = useLanguage();
    const [activeTab, setActiveTab] = useState<'fleet' | 'trips' | 'drivers' | 'students'>('fleet');
    const [selectedItem, setSelectedItem] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState('');
    const [statusFilter, setStatusFilter] = useState<string | 'all'>('all');

    const tabs = [
        { id: 'fleet' as const, name: t('transport.fleet'), icon: '🚌' },
        { id: 'trips' as const, name: t('transport.trips'), icon: '📍' },
        { id: 'drivers' as const, name: t('transport.drivers'), icon: '👨‍✈️' },
        { id: 'students' as const, name: t('transport.students'), icon: '👥' },
    ];

    const handleViewDetails = (item: any, title: string) => {
        setSelectedItem(item);
        setModalTitle(title);
        setIsModalOpen(true);
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'available':
                return <span className="badge badge-success">{t('transport.available')}</span>;
            case 'in-transit':
                return <span className="badge badge-info">{t('transport.inTransit')}</span>;
            case 'maintenance':
                return <span className="badge badge-warning">{t('transport.maintenance')}</span>;
            default:
                return <span className="badge badge-neutral">{status}</span>;
        }
    };

    const getTripStatusBadge = (status: string) => {
        switch (status) {
            case 'completed':
                return <span className="badge badge-success">{t('facilities.status.completed')}</span>;
            case 'in-progress':
                return <span className="badge badge-info">{t('facilities.status.inProgress')}</span>;
            case 'delayed':
                return <span className="badge badge-error">{t('transport.delayed')}</span>;
            case 'scheduled':
                return <span className="badge badge-neutral">{t('facilities.status.scheduled')}</span>;
            default:
                return <span className="badge badge-neutral">{status}</span>;
        }
    };

    return (
        <div className="space-y-12 animate-fadeIn pb-12">
            {/* Page Header */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 p-10 text-white shadow-2xl">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-400 opacity-20 rounded-full blur-3xl"></div>

                <div className="relative z-10">
                    <h2 className="text-4xl font-bold mb-4 tracking-tight leading-tight">{t('transport.title')}</h2>
                    <p className="text-blue-100 text-lg max-w-2xl leading-relaxed opacity-90">
                        {language === 'ar'
                            ? 'نظام إدارة الأسطول وتتبع رحلات الطلاب. راقب الحافلات والسائقين وحضور الطلاب في الوقت الفعلي.'
                            : 'Fleet management and student trip tracking system. Monitor buses, drivers, and student attendance in real-time.'}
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
                                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg transform scale-105'
                                : 'text-gray-600 hover:bg-white/50 hover:text-blue-600'
                                }`}
                        >
                            <span className="text-xl">{tab.icon}</span>
                            <span>{tab.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Fleet Dashboard */}
            {activeTab === 'fleet' && (
                <div className="space-y-10">
                    {/* Fleet Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <button
                            onClick={() => setStatusFilter(statusFilter === 'available' ? 'all' : 'available')}
                            className={`glass-card p-6 bg-gradient-to-br from-emerald-50/50 to-emerald-100/50 border-emerald-100 text-left rtl:text-right transition-all ${statusFilter === 'available' ? 'ring-2 ring-emerald-500 shadow-lg scale-[1.02]' : 'hover:scale-[1.02]'}`}
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-emerald-800 uppercase tracking-wide">{t('transport.available')}</p>
                                    <p className="text-4xl font-bold text-emerald-900 mt-2">
                                        {mockBuses.filter(b => b.status === 'available').length}
                                    </p>
                                </div>
                                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-3xl shadow-sm">✅</div>
                            </div>
                        </button>

                        <button
                            onClick={() => setStatusFilter(statusFilter === 'in-transit' ? 'all' : 'in-transit')}
                            className={`glass-card p-6 bg-gradient-to-br from-blue-50/50 to-blue-100/50 border-blue-100 text-left rtl:text-right transition-all ${statusFilter === 'in-transit' ? 'ring-2 ring-blue-500 shadow-lg scale-[1.02]' : 'hover:scale-[1.02]'}`}
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-blue-800 uppercase tracking-wide">{t('transport.inTransit')}</p>
                                    <p className="text-4xl font-bold text-blue-900 mt-2">
                                        {mockBuses.filter(b => b.status === 'in-transit').length}
                                    </p>
                                </div>
                                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl shadow-sm">🚌</div>
                            </div>
                        </button>

                        <button
                            onClick={() => setStatusFilter(statusFilter === 'maintenance' ? 'all' : 'maintenance')}
                            className={`glass-card p-6 bg-gradient-to-br from-amber-50/50 to-amber-100/50 border-amber-100 text-left rtl:text-right transition-all ${statusFilter === 'maintenance' ? 'ring-2 ring-amber-500 shadow-lg scale-[1.02]' : 'hover:scale-[1.02]'}`}
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-amber-800 uppercase tracking-wide">{t('transport.maintenance')}</p>
                                    <p className="text-4xl font-bold text-amber-900 mt-2">
                                        {mockBuses.filter(b => b.status === 'maintenance').length}
                                    </p>
                                </div>
                                <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center text-3xl shadow-sm">🔧</div>
                            </div>
                        </button>
                    </div>

                    {/* Bus List */}
                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                                {t('transport.fleet')}
                                {statusFilter !== 'all' && (
                                    <span className="text-sm font-normal bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                                        {t('common.filter')}: {getStatusBadge(statusFilter)}
                                        <button onClick={() => setStatusFilter('all')} className="ml-2 hover:text-red-500">✕</button>
                                    </span>
                                )}
                            </h3>
                            <button className="btn-primary flex items-center space-x-2 rtl:space-x-reverse">
                                <span>+</span>
                                <span>{t('common.actions')}</span>
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-200">
                                        <th className="text-right rtl:text-right ltr:text-left py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('transport.plateNumber')}</th>
                                        <th className="text-right rtl:text-right ltr:text-left py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('transport.capacity')}</th>
                                        <th className="text-right rtl:text-right ltr:text-left py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('transport.status')}</th>
                                        <th className="text-right rtl:text-right ltr:text-left py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('transport.driver')}</th>
                                        <th className="text-right rtl:text-right ltr:text-left py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('transport.route')}</th>
                                        <th className="text-right rtl:text-right ltr:text-left py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('common.actions')}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {mockBuses
                                        .filter(bus => statusFilter === 'all' || bus.status === statusFilter)
                                        .map((bus) => {
                                            const driver = mockDrivers.find(d => d.id === bus.driverId);
                                            return (
                                                <tr key={bus.id} className="hover:bg-gray-50/50 transition-colors group">
                                                    <td className="py-4 px-6 font-bold text-gray-900">{bus.plateNumber}</td>
                                                    <td className="py-4 px-6 text-gray-700">{bus.capacity}</td>
                                                    <td className="py-4 px-6">{getStatusBadge(bus.status)}</td>
                                                    <td className="py-4 px-6 text-gray-700">
                                                        {driver ? (language === 'ar' ? driver.nameAr : driver.name) : '-'}
                                                    </td>
                                                    <td className="py-4 px-6 text-gray-700">{language === 'ar' ? bus.currentRouteAr : bus.currentRoute || '-'}</td>
                                                    <td className="py-4 px-6">
                                                        <button
                                                            onClick={() => handleViewDetails(bus, language === 'ar' ? 'تفاصيل الحافلة' : 'Bus Details')}
                                                            className="text-indigo-600 hover:text-indigo-800 font-bold text-sm bg-indigo-50 hover:bg-indigo-100 py-2 px-4 rounded-lg transition-colors"
                                                        >
                                                            {t('common.view')}
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* Trip Tracking */}
            {activeTab === 'trips' && (
                <div className="space-y-10">
                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-2xl font-bold text-gray-900">{t('transport.trips')}</h3>
                            <div className="flex space-x-3 rtl:space-x-reverse">
                                <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 font-medium transition-colors">
                                    {t('common.filter')}
                                </button>
                                <button className="btn-primary">
                                    {t('common.actions')}
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {mockTrips.map((trip) => {
                                const bus = mockBuses.find(b => b.id === trip.busId);
                                const driver = mockDrivers.find(d => d.id === trip.driverId);

                                return (
                                    <div key={trip.id} className="border border-gray-100 bg-white/50 rounded-2xl p-6 hover:shadow-lg hover:border-indigo-100 transition-all duration-300">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center space-x-3 rtl:space-x-reverse mb-2">
                                                    <h4 className="text-xl font-bold text-gray-900">{language === 'ar' ? trip.routeAr : trip.route}</h4>
                                                    {getTripStatusBadge(trip.status)}
                                                </div>
                                                <p className="text-sm text-gray-500 flex items-center gap-2">
                                                    <span className="font-semibold text-indigo-600">{t('transport.plateNumber')}: {bus?.plateNumber}</span>
                                                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                                    <span>{t('transport.driver')}: {driver ? (language === 'ar' ? driver.nameAr : driver.name) : '-'}</span>
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => handleViewDetails(trip, language === 'ar' ? 'تفاصيل الرحلة' : 'Trip Details')}
                                                className="btn-secondary text-sm bg-white hover:bg-gray-50 border border-gray-200 py-2 px-4 rounded-xl"
                                            >
                                                {t('common.view')}
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50/50 rounded-xl border border-gray-100">
                                            <div>
                                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{t('transport.departureTime')}</p>
                                                <p className="font-bold text-gray-900 text-lg">
                                                    {new Date(trip.startTime).toLocaleTimeString(language === 'ar' ? 'ar-AE' : 'en-US')}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{t('transport.arrivalTime')}</p>
                                                <p className="font-bold text-gray-900 text-lg">
                                                    {trip.endTime ? new Date(trip.endTime).toLocaleTimeString(language === 'ar' ? 'ar-AE' : 'en-US') : t('facilities.status.inProgress')}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{t('transport.students')}</p>
                                                <p className="font-bold text-gray-900 text-lg">{trip.studentsOnboard.length}</p>
                                            </div>
                                        </div>

                                        {/* Student Attendance */}
                                        <div className="mt-6">
                                            <p className="text-sm font-bold text-gray-700 mb-3">{t('transport.students')}:</p>
                                            <div className="flex flex-wrap gap-2">
                                                {trip.attendance.map((att) => {
                                                    const student = mockStudents.find(s => s.id === att.studentId);
                                                    return (
                                                        <span
                                                            key={att.studentId}
                                                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${att.status === 'offboard'
                                                                ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                                                : att.status === 'onboard'
                                                                    ? 'bg-blue-50 text-blue-700 border-blue-100'
                                                                    : 'bg-gray-50 text-gray-600 border-gray-100'
                                                                }`}
                                                        >
                                                            {student ? (language === 'ar' ? student.nameAr : student.name) : '-'}
                                                        </span>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* Drivers */}
            {activeTab === 'drivers' && (
                <div className="glass-card p-6">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-2xl font-bold text-gray-900">{t('transport.drivers')}</h3>
                        <button className="btn-primary flex items-center space-x-2 rtl:space-x-reverse">
                            <span>+</span>
                            <span>{t('common.actions')}</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {mockDrivers.map((driver) => {
                            const bus = mockBuses.find(b => b.id === driver.assignedBusId);
                            const isExpired = driver.status === 'expired';

                            return (
                                <div
                                    key={driver.id}
                                    className={`border rounded-2xl p-6 ${isExpired ? 'border-rose-200 bg-rose-50/50' : 'border-gray-100 bg-white/60'
                                        } hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
                                >
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="flex items-center space-x-4 rtl:space-x-reverse">
                                            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-indigo-200">
                                                {driver.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold text-gray-900">{language === 'ar' ? driver.nameAr : driver.name}</h4>
                                                <p className="text-sm text-gray-500 font-medium mt-1">{driver.licenseNumber}</p>
                                            </div>
                                        </div>
                                        {isExpired && (
                                            <span className="badge badge-error">{t('facilities.priority.critical')}</span>
                                        )}
                                    </div>

                                    <div className="space-y-3 text-sm bg-white/50 p-4 rounded-xl border border-gray-100">
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 font-medium">{t('common.phone')}</span>
                                            <span className="font-bold text-gray-900" dir="ltr">{driver.phone}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 font-medium">{t('transport.licenseExpiry')}</span>
                                            <span className={`font-bold ${isExpired ? 'text-rose-600' : 'text-gray-900'}`}>
                                                {new Date(driver.licenseExpiry).toLocaleDateString(language === 'ar' ? 'ar-AE' : 'en-US')}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 font-medium">{t('transport.plateNumber')}</span>
                                            <span className="font-bold text-gray-900">{bus?.plateNumber || '-'}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 font-medium">{t('transport.route')}</span>
                                            <span className="font-bold text-gray-900">{language === 'ar' ? driver.assignedRouteAr : driver.assignedRoute || '-'}</span>
                                        </div>
                                    </div>

                                    <div className="mt-6 flex gap-4">
                                        <button
                                            onClick={() => handleViewDetails(driver, language === 'ar' ? 'تفاصيل السائق' : 'Driver Details')}
                                            className="flex-1 py-2.5 px-4 bg-white border border-gray-200 rounded-xl text-gray-700 font-bold hover:bg-gray-50 hover:text-indigo-600 transition-colors min-w-[100px]"
                                        >
                                            {t('common.view')}
                                        </button>
                                        <button className="flex-1 py-2.5 px-4 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-700 font-bold hover:bg-indigo-100 transition-colors min-w-[100px]">
                                            {t('common.edit')}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Students */}
            {activeTab === 'students' && (
                <div className="glass-card p-6">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-2xl font-bold text-gray-900">{t('transport.students')}</h3>
                        <button className="btn-primary flex items-center space-x-2 rtl:space-x-reverse">
                            <span>+</span>
                            <span>{t('common.actions')}</span>
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-right rtl:text-right ltr:text-left py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('transport.students')}</th>
                                    <th className="text-right rtl:text-right ltr:text-left py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('transport.school')}</th>
                                    <th className="text-right rtl:text-right ltr:text-left py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('transport.plateNumber')}</th>
                                    <th className="text-right rtl:text-right ltr:text-left py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('common.actions')}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {mockStudents.map((student) => {
                                    const bus = mockBuses.find(b => b.id === student.assignedBusId);
                                    return (
                                        <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="py-4 px-6">
                                                <div>
                                                    <p className="font-bold text-gray-900">{language === 'ar' ? student.nameAr : student.name}</p>
                                                    <p className="text-xs text-gray-500 font-medium mt-0.5">{student.grade}</p>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6 text-gray-700 font-medium">{student.school}</td>
                                            <td className="py-4 px-6">
                                                {bus ? (
                                                    <span className="badge badge-info">{bus.plateNumber}</span>
                                                ) : (
                                                    <span className="text-gray-400 text-sm">-</span>
                                                )}
                                            </td>
                                            <td className="py-4 px-6">
                                                <button
                                                    onClick={() => handleViewDetails(student, language === 'ar' ? 'تفاصيل الطالب' : 'Student Details')}
                                                    className="text-indigo-600 hover:text-indigo-800 font-bold text-sm bg-indigo-50 hover:bg-indigo-100 py-2 px-4 rounded-lg transition-colors"
                                                >
                                                    {t('common.view')}
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <DetailsModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalTitle}
                data={selectedItem}
            />
        </div>
    );
}
