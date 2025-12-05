'use client';

import React, { useRef, useState } from 'react';
import * as XLSX from 'xlsx';
import { useLanguage } from '@/contexts/LanguageContext';

interface DataUploaderProps {
    onDataLoaded: (data: any[], fileName: string) => void;
}

export default function DataUploader({ onDataLoaded }: DataUploaderProps) {
    const { t, language } = useLanguage();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);

    const handleFile = async (file: File) => {
        setFileName(file.name);
        const reader = new FileReader();

        reader.onload = (e) => {
            const data = e.target?.result;
            if (data) {
                const workbook = XLSX.read(data, { type: 'binary' });
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];
                const jsonData = XLSX.utils.sheet_to_json(sheet);
                onDataLoaded(jsonData, file.name);
            }
        };

        reader.readAsBinaryString(file);
    };

    const onDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const onDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    return (
        <div
            className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer ${isDragging
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-300 hover:border-purple-400 hover:bg-gray-50'
                }`}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
        >
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept=".xlsx, .xls, .csv"
                onChange={(e) => e.target.files && e.target.files[0] && handleFile(e.target.files[0])}
            />

            <div className="flex flex-col items-center justify-center space-y-4">
                <div className={`p-4 rounded-full ${fileName ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600'}`}>
                    {fileName ? (
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    ) : (
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    )}
                </div>

                <div>
                    <p className="text-lg font-bold text-gray-700">
                        {fileName ? fileName : (language === 'ar' ? 'تحميل بيانات (Excel/CSV)' : 'Upload Data (Excel/CSV)')}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                        {fileName
                            ? (language === 'ar' ? 'تم التحميل بنجاح' : 'File uploaded successfully')
                            : (language === 'ar' ? 'انقر للتحميل أو اسحب الملف هنا' : 'Click to upload or drag and drop')}
                    </p>
                </div>
            </div>
        </div>
    );
}
