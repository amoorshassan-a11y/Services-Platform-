'use client';

import React, { useState, useMemo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import DataUploader from './DataUploader';
import { generatePDF, exportToExcel, exportToPPT, generatePDFWithCharts, exportToPPTWithCharts } from '@/lib/reportGenerator';
import { mockTrips, mockMaintenanceRequests, mockBuses, mockFacilities, mockDrivers, mockStudents } from '@/lib/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

type ReportCategory = 'transportation' | 'facilities' | 'fleet' | 'drivers' | 'students' | 'comprehensive';

export default function ReportsPage() {
    const { t, language } = useLanguage();
    const [reportCategory, setReportCategory] = useState<ReportCategory>('transportation');
    const [reportType, setReportType] = useState<'summary' | 'detailed' | 'analytics'>('summary');
    const [searchQuery, setSearchQuery] = useState('');
    const [uploadedData, setUploadedData] = useState<any[] | null>(null);
    const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

    // Report Type Options
    const reportCategories = [
        { id: 'transportation' as const, name: language === 'ar' ? 'تقارير النقل' : 'Transportation Reports', icon: '🚌' },
        { id: 'facilities' as const, name: language === 'ar' ? 'تقارير المرافق' : 'Facilities Reports', icon: '🏢' },
        { id: 'fleet' as const, name: language === 'ar' ? 'تقارير الأسطول' : 'Fleet Reports', icon: '🚐' },
        { id: 'drivers' as const, name: language === 'ar' ? 'تقارير السائقين' : 'Driver Reports', icon: '👨‍✈️' },
        { id: 'students' as const, name: language === 'ar' ? 'تقارير الطلاب' : 'Student Reports', icon: '🎓' },
        { id: 'comprehensive' as const, name: language === 'ar' ? 'تقرير شامل' : 'Comprehensive Report', icon: '📊' },
    ];

    const reportTypes = [
        { id: 'summary' as const, name: language === 'ar' ? 'ملخص' : 'Summary', description: language === 'ar' ? 'نظرة عامة سريعة' : 'Quick overview' },
        { id: 'detailed' as const, name: language === 'ar' ? 'تفصيلي' : 'Detailed', description: language === 'ar' ? 'بيانات كاملة' : 'Complete data' },
        { id: 'analytics' as const, name: language === 'ar' ? 'تحليلي' : 'Analytics', description: language === 'ar' ? 'مع الرسوم البيانية' : 'With charts' },
    ];

    // Filtered Data Logic
    const filteredTrips = useMemo(() => {
        if (!searchQuery) return mockTrips;
        return mockTrips.filter(trip =>
            trip.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trip.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trip.busId.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    const filteredMaintenance = useMemo(() => {
        if (!searchQuery) return mockMaintenanceRequests;
        return mockMaintenanceRequests.filter(req =>
            req.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            req.school.toLowerCase().includes(searchQuery.toLowerCase()) ||
            req.priority.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    // Chart Data Preparation
    const tripStatusData = useMemo(() => [
        { name: t('facilities.status.completed'), value: filteredTrips.filter(t => t.status === 'completed').length, fill: '#10b981' },
        { name: t('transport.delayed'), value: filteredTrips.filter(t => t.status === 'delayed').length, fill: '#f59e0b' },
        { name: t('facilities.status.inProgress'), value: filteredTrips.filter(t => t.status === 'in-progress').length, fill: '#3b82f6' },
    ], [filteredTrips, t]);

    const maintenancePriorityData = useMemo(() => [
        { name: t('facilities.priority.critical'), count: filteredMaintenance.filter(r => r.priority === 'critical').length },
        { name: t('facilities.priority.high'), count: filteredMaintenance.filter(r => r.priority === 'high').length },
        { name: t('facilities.priority.medium'), count: filteredMaintenance.filter(r => r.priority === 'medium').length },
        { name: t('facilities.priority.low'), count: filteredMaintenance.filter(r => r.priority === 'low').length },
    ], [filteredMaintenance, t]);

    const handleDataLoaded = (data: any[], fileName: string) => {
        setUploadedData(data);
        setUploadedFileName(fileName);
        alert(language === 'ar' ? `تم تحميل ${data.length} سجل بنجاح` : `Successfully loaded ${data.length} records`);
    };

    const handleExportPDF = async () => {
        try {
            // Force English for PDF compatibility
            const isArabic = language === 'ar';
            if (isArabic) {
                alert('Note: PDF reports are currently generated in English for compatibility.');
            }

            if (reportCategory === 'transportation') {
                const columns = ['Date', 'Route', 'Bus', 'Status', 'Students'];
                const data = filteredTrips.map(t => [
                    new Date(t.startTime).toLocaleDateString('en-US'),
                    t.route,
                    t.busId,
                    t.status,
                    t.studentsOnboard.length
                ]);

                // Use chart-enabled PDF for analytics reports
                if (reportType === 'analytics') {
                    const chartImages = [
                        { id: 'trip-status-chart', title: 'Trip Status Distribution' },
                        { id: 'trip-timeline-chart', title: 'Trips Over Time' }
                    ];
                    await generatePDFWithCharts('Transportation Analytics Report', columns, data, chartImages, 'en');
                } else {
                    generatePDF('Transportation Report', columns, data, 'en');
                }
            } else {
                const columns = ['Date', 'Title', 'School', 'Priority', 'Status'];
                const data = filteredMaintenance.map(m => [
                    new Date(m.reportedDate).toLocaleDateString('en-US'),
                    m.title,
                    m.school,
                    m.priority,
                    m.status
                ]);

                // Use chart-enabled PDF for analytics reports
                if (reportType === 'analytics') {
                    const chartImages = [
                        { id: 'maintenance-priority-chart', title: 'Maintenance by Priority' },
                        { id: 'maintenance-timeline-chart', title: 'Maintenance Over Time' }
                    ];
                    await generatePDFWithCharts('Facilities Analytics Report', columns, data, chartImages, 'en');
                } else {
                    generatePDF('Facilities Report', columns, data, 'en');
                }
            }

            // Success message
            setTimeout(() => {
                alert(language === 'ar'
                    ? 'تم إنشاء ملف PDF بنجاح! تحقق من مجلد التنزيلات.'
                    : 'PDF file generated successfully! Check your downloads folder.');
            }, 500);
        } catch (error) {
            console.error('PDF Export Error:', error);
            alert(language === 'ar'
                ? 'حدث خطأ أثناء إنشاء ملف PDF'
                : 'Error generating PDF file');
        }
    };

    const handleExportExcel = () => {
        try {
            if (reportCategory === 'transportation') {
                exportToExcel('Transportation_Report', filteredTrips);
            } else {
                exportToExcel('Facilities_Report', filteredMaintenance);
            }

            // Success message
            setTimeout(() => {
                alert(language === 'ar'
                    ? 'تم إنشاء ملف Excel بنجاح! تحقق من مجلد التنزيلات.'
                    : 'Excel file generated successfully! Check your downloads folder.');
            }, 500);
        } catch (error) {
            console.error('Excel Export Error:', error);
            alert(language === 'ar'
                ? 'حدث خطأ أثناء إنشاء ملف Excel'
                : 'Error generating Excel file');
        }
    };

    const handleExportPPT = async () => {
        try {
            if (reportCategory === 'transportation') {
                const columns = ['Date', 'Route', 'Bus', 'Status', 'Students'];
                const data = filteredTrips.map(t => [
                    new Date(t.startTime).toLocaleDateString(),
                    language === 'ar' ? t.routeAr || t.route : t.route,
                    t.busId,
                    t.status,
                    t.studentsOnboard.length
                ]);

                // Use chart-enabled PPT for analytics reports
                if (reportType === 'analytics') {
                    const chartImages = [
                        { id: 'trip-status-chart', title: 'Trip Status Distribution' },
                        { id: 'trip-timeline-chart', title: 'Trips Over Time' }
                    ];
                    await exportToPPTWithCharts('Transportation Analytics Overview', columns, data, chartImages);
                } else {
                    await exportToPPT('Transportation Overview', columns, data);
                }
            } else {
                const columns = ['Date', 'Title', 'School', 'Priority', 'Status'];
                const data = filteredMaintenance.map(m => [
                    new Date(m.reportedDate).toLocaleDateString(),
                    language === 'ar' ? m.titleAr : m.title,
                    m.school,
                    m.priority,
                    m.status
                ]);

                // Use chart-enabled PPT for analytics reports
                if (reportType === 'analytics') {
                    const chartImages = [
                        { id: 'maintenance-priority-chart', title: 'Maintenance by Priority' },
                        { id: 'maintenance-timeline-chart', title: 'Maintenance Over Time' }
                    ];
                    await exportToPPTWithCharts('Facilities Analytics Overview', columns, data, chartImages);
                } else {
                    await exportToPPT('Facilities Overview', columns, data);
                }
            }

            // Success message
            alert(language === 'ar'
                ? 'تم إنشاء ملف PowerPoint بنجاح! تحقق من مجلد التنزيلات.'
                : 'PowerPoint file generated successfully! Check your downloads folder.');
        } catch (error) {
            console.error('PPT Export Error:', error);
            alert(language === 'ar'
                ? 'حدث خطأ أثناء إنشاء ملف PowerPoint'
                : 'Error generating PowerPoint file');
        }
    };

    return (
        <div className="space-y-12 animate-fadeIn pb-12">
            {/* Page Header */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-600 p-10 text-white shadow-2xl">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-emerald-400 opacity-20 rounded-full blur-3xl"></div>

                <div className="relative z-10">
                    <h2 className="text-4xl font-bold mb-4 tracking-tight leading-tight">{t('nav.reports')}</h2>
                    <p className="text-emerald-100 text-lg max-w-2xl leading-relaxed opacity-90">
                        {language === 'ar'
                            ? 'لوحة تحليلات وتقارير شاملة. تصدير البيانات، تحميل الملفات، ومراقبة الأداء.'
                            : 'Comprehensive analytics and reporting dashboard. Export data, upload files, and monitor performance.'}
                    </p>
                </div>
            </div>

            {/* Controls Section */}
            <div className="space-y-6">
                {/* Report Category Selector */}
                <div className="glass-panel p-6 rounded-2xl">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">{language === 'ar' ? 'نوع التقرير' : 'Report Category'}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {reportCategories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setReportCategory(category.id)}
                                className={`p-4 rounded-xl font-bold transition-all duration-300 flex flex-col items-center justify-center space-y-2 ${reportCategory === category.id
                                    ? 'bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-lg transform scale-105'
                                    : 'bg-white/50 text-gray-600 hover:bg-white hover:text-emerald-600 hover:shadow-md'
                                    }`}
                            >
                                <span className="text-3xl">{category.icon}</span>
                                <span className="text-xs text-center leading-tight">{category.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Report Type & Search */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Report Detail Level */}
                    <div className="glass-panel p-4 rounded-2xl lg:col-span-2">
                        <h4 className="text-sm font-bold text-gray-700 mb-3">{language === 'ar' ? 'مستوى التفاصيل' : 'Detail Level'}</h4>
                        <div className="flex space-x-2 rtl:space-x-reverse">
                            {reportTypes.map((type) => (
                                <button
                                    key={type.id}
                                    onClick={() => setReportType(type.id)}
                                    className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all duration-300 ${reportType === type.id
                                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                                        : 'bg-white/50 text-gray-600 hover:bg-white hover:text-emerald-600'
                                        }`}
                                >
                                    <div className="text-sm">{type.name}</div>
                                    <div className="text-xs opacity-75">{type.description}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="glass-panel p-4 rounded-2xl flex items-center">
                        <div className="relative w-full">
                            <input
                                type="text"
                                placeholder={language === 'ar' ? 'بحث في قاعدة البيانات...' : 'Search database...'}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none bg-white/50"
                            />
                            <svg className="w-6 h-6 text-gray-400 absolute left-4 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Data Upload Section */}
            <div className="glass-card p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>📥</span>
                    {language === 'ar' ? 'استيراد بيانات مجمعة' : 'Bulk Data Import'}
                </h3>
                <DataUploader onDataLoaded={handleDataLoaded} />
                {uploadedData && (
                    <div className="mt-4 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="font-bold">
                                {language === 'ar' ? 'البيانات جاهزة للمعالجة:' : 'Data ready for processing:'} {uploadedFileName}
                            </span>
                        </div>
                        <span className="bg-white px-3 py-1 rounded-lg text-sm font-bold shadow-sm">
                            {uploadedData.length} {language === 'ar' ? 'سجل' : 'records'}
                        </span>
                    </div>
                )}
            </div>

            {/* Transportation Reports */}
            {reportCategory === 'transportation' && (
                <div className="space-y-10">
                    {/* Visual Charts Row - Only for Analytics */}
                    {reportType === 'analytics' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
                            <div className="glass-card p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">
                                    {language === 'ar' ? 'حالة الرحلات' : 'Trips Status'}
                                </h3>
                                <div id="trip-status-chart" className="h-64">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={tripStatusData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                                labelLine={false}
                                                label={(entry) => `${entry.name}: ${entry.value}`}
                                                fill="#8884d8"
                                            >
                                                {tripStatusData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                            <div className="glass-card p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">
                                    {language === 'ar' ? 'الطلاب المنقولين (آخر 7 أيام)' : 'Students Transported (Last 7 Days)'}
                                </h3>
                                <div className="h-64">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={[
                                            { day: language === 'ar' ? 'الاثنين' : 'Mon', students: 120 },
                                            { day: language === 'ar' ? 'الثلاثاء' : 'Tue', students: 132 },
                                            { day: language === 'ar' ? 'الأربعاء' : 'Wed', students: 125 },
                                            { day: language === 'ar' ? 'الخميس' : 'Thu', students: 140 },
                                            { day: language === 'ar' ? 'الجمعة' : 'Fri', students: 110 },
                                        ]}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="day" />
                                            <YAxis />
                                            <Tooltip />
                                            <Line type="monotone" dataKey="students" stroke="#4f46e5" strokeWidth={2} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="glass-card p-6 bg-gradient-to-br from-blue-50/50 to-blue-100/50 border-blue-100">
                            <div className="text-center">
                                <p className="text-sm font-bold text-blue-800 uppercase tracking-wide mb-2">{t('common.total')} {t('transport.trips')}</p>
                                <p className="text-4xl font-bold text-blue-900">{filteredTrips.length}</p>
                            </div>
                        </div>
                        <div className="glass-card p-6 bg-gradient-to-br from-emerald-50/50 to-emerald-100/50 border-emerald-100">
                            <div className="text-center">
                                <p className="text-sm font-bold text-emerald-800 uppercase tracking-wide mb-2">{t('transport.onTime')}</p>
                                <p className="text-4xl font-bold text-emerald-900">
                                    {Math.round((filteredTrips.filter(t => t.status === 'completed').length / filteredTrips.length) * 100) || 0}%
                                </p>
                            </div>
                        </div>
                        <div className="glass-card p-6 bg-gradient-to-br from-purple-50/50 to-purple-100/50 border-purple-100">
                            <div className="text-center">
                                <p className="text-sm font-bold text-purple-800 uppercase tracking-wide mb-2">{t('transport.students')}</p>
                                <p className="text-4xl font-bold text-purple-900">
                                    {filteredTrips.reduce((acc, curr) => acc + curr.studentsOnboard.length, 0)}
                                </p>
                            </div>
                        </div>
                        <div className="glass-card p-6 bg-gradient-to-br from-amber-50/50 to-amber-100/50 border-amber-100">
                            <div className="text-center">
                                <p className="text-sm font-bold text-amber-800 uppercase tracking-wide mb-2">{t('transport.delayed')}</p>
                                <p className="text-4xl font-bold text-amber-900">
                                    {filteredTrips.filter(t => t.status === 'delayed').length}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Data Table */}
                    <div className="glass-card p-6">
                        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                            <h3 className="text-2xl font-bold text-gray-900">{t('transport.trips')}</h3>
                            <div className="flex space-x-3 rtl:space-x-reverse w-full md:w-auto">
                                <button
                                    onClick={handleExportExcel}
                                    className="flex-1 md:flex-none px-6 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-green-50 hover:text-green-700 hover:border-green-200 font-bold transition-all flex items-center justify-center gap-2"
                                >
                                    <span>📊</span>
                                    <span>Excel</span>
                                </button>
                                <button
                                    onClick={handleExportPPT}
                                    className="flex-1 md:flex-none px-6 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200 font-bold transition-all flex items-center justify-center gap-2"
                                >
                                    <span>🖥️</span>
                                    <span>PPT</span>
                                </button>
                                <button
                                    onClick={handleExportPDF}
                                    className="flex-1 md:flex-none px-6 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 font-bold transition-all shadow-lg hover:shadow-emerald-200 flex items-center justify-center gap-2"
                                >
                                    <span>📄</span>
                                    <span>PDF</span>
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-gray-100">
                            <table className="w-full">
                                <thead className="bg-gray-50/50">
                                    <tr>
                                        <th className="text-left rtl:text-right py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('common.date')}</th>
                                        <th className="text-left rtl:text-right py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('transport.route')}</th>
                                        <th className="text-left rtl:text-right py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('transport.plateNumber')}</th>
                                        <th className="text-left rtl:text-right py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('common.status')}</th>
                                        <th className="text-left rtl:text-right py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('transport.students')}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredTrips.map((trip) => (
                                        <tr key={trip.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="py-4 px-6 font-medium text-gray-900">
                                                {new Date(trip.startTime).toLocaleDateString(language === 'ar' ? 'ar-AE' : 'en-US')}
                                            </td>
                                            <td className="py-4 px-6 text-gray-700 font-medium">
                                                {language === 'ar' ? trip.routeAr : trip.route}
                                            </td>
                                            <td className="py-4 px-6 text-gray-600 dir-ltr text-right rtl:text-left">
                                                {mockBuses.find(b => b.id === trip.busId)?.plateNumber || trip.busId}
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${trip.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                                                    trip.status === 'delayed' ? 'bg-amber-100 text-amber-700' :
                                                        'bg-blue-100 text-blue-700'
                                                    }`}>
                                                    {trip.status}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6 text-gray-700 font-bold">
                                                {trip.studentsOnboard.length}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* Facilities Reports */}
            {reportCategory === 'facilities' && (
                <div className="space-y-10">
                    {/* Visual Charts Row - Only for Analytics */}
                    {reportType === 'analytics' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
                            <div className="glass-card p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">
                                    {language === 'ar' ? 'البلاغات حسب الأولوية' : 'Issues by Priority'}
                                </h3>
                                <div id="maintenance-priority-chart" className="h-64">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={maintenancePriorityData}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="name" />
                                            <YAxis />
                                            <Tooltip />
                                            <Bar dataKey="count" fill="#8884d8">
                                                {maintenancePriorityData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={
                                                        entry.name === t('facilities.priority.critical') ? '#ef4444' :
                                                            entry.name === t('facilities.priority.high') ? '#f97316' :
                                                                entry.name === t('facilities.priority.medium') ? '#eab308' : '#94a3b8'
                                                    } />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                            <div className="glass-card p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">
                                    {language === 'ar' ? 'اتجاه وقت الحل' : 'Resolution Time Trend'}
                                </h3>
                                <div id="maintenance-timeline-chart" className="h-64">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={[
                                            { month: language === 'ar' ? 'يناير' : 'Jan', hours: 48 },
                                            { month: language === 'ar' ? 'فبراير' : 'Feb', hours: 42 },
                                            { month: language === 'ar' ? 'مارس' : 'Mar', hours: 36 },
                                            { month: language === 'ar' ? 'أبريل' : 'Apr', hours: 30 },
                                            { month: language === 'ar' ? 'مايو' : 'May', hours: 24 },
                                        ]}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="month" />
                                            <YAxis />
                                            <Tooltip />
                                            <Line type="monotone" dataKey="hours" stroke="#10b981" strokeWidth={2} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="glass-card p-6 bg-gradient-to-br from-blue-50/50 to-blue-100/50 border-blue-100">
                            <div className="text-center">
                                <p className="text-sm font-bold text-blue-800 uppercase tracking-wide mb-2">{t('common.total')}</p>
                                <p className="text-4xl font-bold text-blue-900">{filteredMaintenance.length}</p>
                            </div>
                        </div>
                        <div className="glass-card p-6 bg-gradient-to-br from-emerald-50/50 to-emerald-100/50 border-emerald-100">
                            <div className="text-center">
                                <p className="text-sm font-bold text-emerald-800 uppercase tracking-wide mb-2">{t('facilities.status.completed')}</p>
                                <p className="text-4xl font-bold text-emerald-900">
                                    {filteredMaintenance.filter(r => r.status === 'completed').length}
                                </p>
                            </div>
                        </div>
                        <div className="glass-card p-6 bg-gradient-to-br from-rose-50/50 to-rose-100/50 border-rose-100">
                            <div className="text-center">
                                <p className="text-sm font-bold text-rose-800 uppercase tracking-wide mb-2">{t('facilities.priority.critical')}</p>
                                <p className="text-4xl font-bold text-rose-900">
                                    {filteredMaintenance.filter(r => r.priority === 'critical').length}
                                </p>
                            </div>
                        </div>
                        <div className="glass-card p-6 bg-gradient-to-br from-purple-50/50 to-purple-100/50 border-purple-100">
                            <div className="text-center">
                                <p className="text-sm font-bold text-purple-800 uppercase tracking-wide mb-2">{t('dashboard.facilityReadiness')}</p>
                                <p className="text-4xl font-bold text-purple-900">87%</p>
                            </div>
                        </div>
                    </div>

                    {/* Data Table */}
                    <div className="glass-card p-6">
                        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                            <h3 className="text-2xl font-bold text-gray-900">{t('facilities.maintenance')}</h3>
                            <div className="flex space-x-3 rtl:space-x-reverse w-full md:w-auto">
                                <button
                                    onClick={handleExportExcel}
                                    className="flex-1 md:flex-none px-6 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-green-50 hover:text-green-700 hover:border-green-200 font-bold transition-all flex items-center justify-center gap-2"
                                >
                                    <span>📊</span>
                                    <span>Excel</span>
                                </button>
                                <button
                                    onClick={handleExportPPT}
                                    className="flex-1 md:flex-none px-6 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200 font-bold transition-all flex items-center justify-center gap-2"
                                >
                                    <span>🖥️</span>
                                    <span>PPT</span>
                                </button>
                                <button
                                    onClick={handleExportPDF}
                                    className="flex-1 md:flex-none px-6 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 font-bold transition-all shadow-lg hover:shadow-emerald-200 flex items-center justify-center gap-2"
                                >
                                    <span>📄</span>
                                    <span>PDF</span>
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-gray-100">
                            <table className="w-full">
                                <thead className="bg-gray-50/50">
                                    <tr>
                                        <th className="text-left rtl:text-right py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('common.date')}</th>
                                        <th className="text-left rtl:text-right py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('facilities.issueType')}</th>
                                        <th className="text-left rtl:text-right py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('transport.school')}</th>
                                        <th className="text-left rtl:text-right py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('facilities.priority')}</th>
                                        <th className="text-left rtl:text-right py-4 px-6 font-bold text-gray-600 uppercase text-xs tracking-wider">{t('common.status')}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredMaintenance.map((req) => (
                                        <tr key={req.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="py-4 px-6 font-medium text-gray-900">
                                                {new Date(req.reportedDate).toLocaleDateString(language === 'ar' ? 'ar-AE' : 'en-US')}
                                            </td>
                                            <td className="py-4 px-6 text-gray-700 font-medium">
                                                {language === 'ar' ? req.titleAr : req.title}
                                            </td>
                                            <td className="py-4 px-6 text-gray-600">
                                                {req.school}
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${req.priority === 'critical' ? 'bg-rose-100 text-rose-700' :
                                                    req.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                                                        'bg-blue-100 text-blue-700'
                                                    }`}>
                                                    {req.priority}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${req.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                                                    req.status === 'new' ? 'bg-blue-100 text-blue-700' :
                                                        'bg-amber-100 text-amber-700'
                                                    }`}>
                                                    {req.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
