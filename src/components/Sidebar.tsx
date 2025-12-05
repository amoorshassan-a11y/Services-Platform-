'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Sidebar() {
    const pathname = usePathname();
    const { t, language, setLanguage } = useLanguage();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const menuItems = [
        {
            name: t('nav.dashboard'),
            path: '/',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            ),
        },
        {
            name: t('nav.transportation'),
            path: '/transportation',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
            ),
        },
        {
            name: t('nav.facilities'),
            path: '/facilities',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            ),
        },
        {
            name: t('nav.reports'),
            path: '/reports',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            ),
        },
        {
            name: t('nav.settings'),
            path: '/settings',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
        },
    ];

    return (
        <>
            {/* Mobile Header */}
            <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-slate-900/95 backdrop-blur-md text-white z-50 flex items-center justify-between px-4 shadow-lg border-b border-white/10">
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/30">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                        </svg>
                    </div>
                    <span className="font-bold text-lg tracking-wide">وزارة التربية</span>
                </div>
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isMobileMenuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Particle Animation Styles */}
            <style jsx>{`
                @keyframes particle-float-1 {
                    0%, 100% { transform: translate(0, 0); opacity: 0.6; }
                    50% { transform: translate(-30px, -40px); opacity: 1; }
                }
                @keyframes particle-float-2 {
                    0%, 100% { transform: translate(0, 0); opacity: 0.5; }
                    50% { transform: translate(40px, 50px); opacity: 0.9; }
                }
                @keyframes particle-float-3 {
                    0%, 100% { transform: translate(0, 0); opacity: 0.6; }
                    50% { transform: translate(-20px, 60px); opacity: 1; }
                }
                @keyframes particle-float-4 {
                    0%, 100% { transform: translate(0, 0); opacity: 0.5; }
                    50% { transform: translate(35px, -45px); opacity: 0.9; }
                }
                @keyframes particle-float-5 {
                    0%, 100% { transform: translate(0, 0); opacity: 0.6; }
                    50% { transform: translate(-25px, -30px); opacity: 1; }
                }
                @keyframes particle-rotate-1 {
                    0% { transform: rotate(45deg) translate(0, 0); opacity: 0.4; }
                    50% { transform: rotate(225deg) translate(-20px, 30px); opacity: 0.7; }
                    100% { transform: rotate(405deg) translate(0, 0); opacity: 0.4; }
                }
                @keyframes particle-rotate-2 {
                    0% { transform: rotate(45deg) translate(0, 0); opacity: 0.4; }
                    50% { transform: rotate(225deg) translate(25px, -25px); opacity: 0.7; }
                    100% { transform: rotate(405deg) translate(0, 0); opacity: 0.4; }
                }
                @keyframes particle-pulse-1 {
                    0%, 100% { transform: scale(1); opacity: 0.4; }
                    50% { transform: scale(1.5); opacity: 0.7; }
                }
                @keyframes particle-pulse-2 {
                    0%, 100% { transform: scale(1); opacity: 0.4; }
                    50% { transform: scale(1.3); opacity: 0.6; }
                }
                @keyframes particle-pulse-3 {
                    0%, 100% { transform: scale(1); opacity: 0.3; }
                    50% { transform: scale(1.4); opacity: 0.5; }
                }
                @keyframes particle-slide-1 {
                    0% { transform: translateX(-100%); opacity: 0; }
                    50% { opacity: 0.5; }
                    100% { transform: translateX(400%); opacity: 0; }
                }
                @keyframes particle-slide-2 {
                    0% { transform: translateX(100%); opacity: 0; }
                    50% { opacity: 0.5; }
                    100% { transform: translateX(-400%); opacity: 0; }
                }
                @keyframes particle-slide-3 {
                    0% { transform: translateX(-100%); opacity: 0; }
                    50% { opacity: 0.5; }
                    100% { transform: translateX(400%); opacity: 0; }
                }
                @keyframes float-slow {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    25% { transform: translate(20px, -30px) scale(1.05); }
                    50% { transform: translate(-15px, -50px) scale(0.95); }
                    75% { transform: translate(25px, -25px) scale(1.02); }
                }
                @keyframes float-medium {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33% { transform: translate(-25px, 40px) scale(1.08); }
                    66% { transform: translate(30px, -35px) scale(0.92); }
                }
            `}</style>

            {/* Sidebar Container */}
            <aside className={`
                fixed lg:top-4 lg:bottom-4 lg:h-[calc(100vh-2rem)] h-screen w-72 
                ${language === 'ar' ? 'right-0 lg:right-4' : 'left-0 lg:left-4'}
                bg-slate-900/95 backdrop-blur-2xl text-white shadow-2xl z-40
                transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1)
                lg:translate-x-0 lg:rounded-3xl lg:border lg:border-white/10
                ${isMobileMenuOpen ? 'translate-x-0' : (language === 'ar' ? 'translate-x-full' : '-translate-x-full')}
                flex flex-col justify-between
                pt-20 lg:pt-0 overflow-hidden
            `}>
                {/* Dynamic Particle Background - AntiGravity Style */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                    {/* Floating Circles */}
                    <div className="absolute w-3 h-3 bg-indigo-400/60 rounded-full"
                        style={{ top: '15%', right: '20%', animation: 'particle-float-1 8s ease-in-out infinite' }}></div>
                    <div className="absolute w-2 h-2 bg-purple-400/50 rounded-full"
                        style={{ top: '35%', left: '15%', animation: 'particle-float-2 10s ease-in-out infinite' }}></div>
                    <div className="absolute w-4 h-4 bg-pink-400/60 rounded-full"
                        style={{ top: '55%', right: '10%', animation: 'particle-float-3 12s ease-in-out infinite' }}></div>
                    <div className="absolute w-2.5 h-2.5 bg-blue-400/50 rounded-full"
                        style={{ top: '75%', left: '25%', animation: 'particle-float-4 9s ease-in-out infinite' }}></div>
                    <div className="absolute w-3 h-3 bg-violet-400/60 rounded-full"
                        style={{ top: '90%', right: '30%', animation: 'particle-float-5 11s ease-in-out infinite' }}></div>

                    {/* Floating Squares */}
                    <div className="absolute w-4 h-4 bg-gradient-to-br from-indigo-500/40 to-purple-500/40 rotate-45"
                        style={{ top: '25%', right: '15%', animation: 'particle-rotate-1 15s linear infinite' }}></div>
                    <div className="absolute w-3 h-3 bg-gradient-to-br from-pink-500/40 to-violet-500/40 rotate-45"
                        style={{ top: '60%', left: '20%', animation: 'particle-rotate-2 20s linear infinite' }}></div>

                    {/* Floating Rings */}
                    <div className="absolute w-8 h-8 border-2 border-indigo-400/40 rounded-full"
                        style={{ top: '10%', left: '10%', animation: 'particle-pulse-1 4s ease-in-out infinite' }}></div>
                    <div className="absolute w-6 h-6 border-2 border-purple-400/40 rounded-full"
                        style={{ top: '45%', right: '25%', animation: 'particle-pulse-2 5s ease-in-out infinite' }}></div>
                    <div className="absolute w-10 h-10 border-2 border-pink-400/30 rounded-full"
                        style={{ top: '80%', right: '15%', animation: 'particle-pulse-3 6s ease-in-out infinite' }}></div>

                    {/* Glowing Lines */}
                    <div className="absolute w-16 h-0.5 bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent"
                        style={{ top: '20%', left: '0', animation: 'particle-slide-1 8s ease-in-out infinite' }}></div>
                    <div className="absolute w-20 h-0.5 bg-gradient-to-r from-transparent via-purple-400/50 to-transparent"
                        style={{ top: '50%', right: '0', animation: 'particle-slide-2 10s ease-in-out infinite' }}></div>
                    <div className="absolute w-12 h-0.5 bg-gradient-to-r from-transparent via-pink-400/50 to-transparent"
                        style={{ top: '70%', left: '0', animation: 'particle-slide-3 12s ease-in-out infinite' }}></div>

                    {/* Large Gradient Orbs for Depth */}
                    <div className="absolute w-40 h-40 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 rounded-full blur-2xl"
                        style={{ top: '5%', right: '-10%', animation: 'float-slow 20s ease-in-out infinite' }}></div>
                    <div className="absolute w-32 h-32 bg-gradient-to-br from-pink-600/20 to-violet-600/20 rounded-full blur-2xl"
                        style={{ bottom: '10%', left: '-10%', animation: 'float-medium 15s ease-in-out infinite' }}></div>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                    {/* Logo Section */}
                    <div className="hidden lg:flex flex-col items-center justify-center pt-10 pb-6 px-8">
                        <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-500/30 mb-6 transform hover:scale-105 transition-transform duration-300">
                            <svg className="w-10 h-10 text-white drop-shadow-md" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                            </svg>
                        </div>
                        <h1 className="text-xl font-bold text-center tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 mb-8">
                            وزارة التربية<br />والتعليم
                        </h1>
                    </div>

                    {/* Navigation Menu */}
                    <nav className="px-4 space-y-3 pb-6">
                        {menuItems.map((item) => {
                            const isActive = pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`
                                        group relative flex items-center space-x-4 rtl:space-x-reverse px-5 py-4 rounded-2xl 
                                        transition-all duration-300 overflow-hidden
                                        ${isActive ? 'bg-white/10 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}
                                    `}
                                >
                                    {isActive && (
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-400 to-purple-400 rounded-r-full"></div>
                                    )}

                                    <div className={`
                                        relative z-10 p-2 rounded-xl transition-all duration-300
                                        ${isActive ? 'bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg' : 'bg-white/5 group-hover:bg-white/10 group-hover:scale-110'}
                                    `}>
                                        {item.icon}
                                    </div>

                                    <span className={`relative z-10 font-bold text-base tracking-wide transition-all duration-300 ${isActive ? 'translate-x-1 rtl:-translate-x-1' : ''}`}>
                                        {item.name}
                                    </span>

                                    {/* Hover Glow Effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Spacer - Reduced */}
                    <div className="flex-1 min-h-[2rem]"></div>

                    {/* Bottom Section */}
                    <div className="px-4 pb-8 space-y-4">
                        {/* Language Switcher */}
                        <div className="bg-black/40 backdrop-blur-md rounded-2xl p-1.5 flex border border-white/5">
                            <button
                                onClick={() => setLanguage('ar')}
                                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${language === 'ar'
                                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                العربية
                            </button>
                            <button
                                onClick={() => setLanguage('en')}
                                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${language === 'en'
                                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                English
                            </button>
                        </div>

                        {/* User Profile Card */}
                        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 p-4 border border-white/10 group cursor-pointer hover:bg-white/15 transition-colors">
                            <div className="flex items-center space-x-3 rtl:space-x-reverse relative z-10">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-lg shadow-lg ring-2 ring-white/20">
                                    A
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-white truncate group-hover:text-indigo-200 transition-colors">Admin User</p>
                                    <p className="text-xs text-gray-400 truncate">admin@moe.com</p>
                                </div>
                                <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden animate-fadeIn"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}
        </>
    );
}
