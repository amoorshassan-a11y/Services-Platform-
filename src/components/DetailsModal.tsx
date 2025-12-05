'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface DetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    data: any;
}

export default function DetailsModal({ isOpen, onClose, title, data }: DetailsModalProps) {
    const { t, language } = useLanguage();

    if (!isOpen || !data) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-t-2xl">
                    <h3 className="text-2xl font-bold">{title}</h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/20 rounded-full transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className="p-10 overflow-y-auto flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {Object.entries(data).map(([key, value]) => {
                            if (key === 'id' || key.includes('Ar') || typeof value === 'object') return null; // Skip ID and Arabic fields for cleaner view

                            // Format key
                            const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());

                            return (
                                <div key={key} className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                                    <p className="text-sm font-medium text-gray-500 mb-2">{label}</p>
                                    <p className="text-lg font-bold text-gray-900 break-words">
                                        {String(value)}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-8 border-t border-gray-100 bg-gray-50 flex justify-end gap-4 rounded-b-2xl">
                    <button
                        onClick={onClose}
                        className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-bold hover:bg-gray-100 transition-colors"
                    >
                        {language === 'ar' ? 'إغلاق' : 'Close'}
                    </button>
                    <button className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                        {language === 'ar' ? 'تعديل' : 'Edit'}
                    </button>
                </div>
            </div>
        </div>
    );
}
