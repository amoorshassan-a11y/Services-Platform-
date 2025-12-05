import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "منصة وزارة التربية والتعليم",
  description: "منصة تتبع نقل الطلاب ومرافق المدارس - وزارة التربية والتعليم",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.variable} ${cairo.variable} font-sans antialiased bg-gray-50`}>
        <LanguageProvider>
          <div className="flex flex-col md:flex-row min-h-screen pb-8">
            {/* Demo Banner */}
            <div className="fixed top-0 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-6 py-1 rounded-b-lg font-bold z-[100] shadow-lg text-sm tracking-wider">
              DEMO VERSION
            </div>

            {/* Sidebar - Top on mobile, Right on desktop (RTL) */}
            <Sidebar />

            {/* Main Content Area */}
            {/* Using custom class desktop-sidebar-offset to force margin-right on desktop */}
            <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 desktop-sidebar-offset w-full">
              <Header />
              <main className="flex-1 overflow-x-hidden">
                <div className="container mx-auto px-6 md:px-12 lg:px-24 py-12 md:py-16">
                  {children}
                </div>
              </main>
            </div>

            {/* Copyright Footer */}
            <div className="fixed bottom-0 left-0 w-full bg-slate-900/95 backdrop-blur text-white py-2 z-[100] border-t border-slate-700">
              <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs opacity-80">
                <p>© 2025 STS Co. Ltd. All Rights Reserved.</p>
                <p className="font-semibold">CONFIDENTIAL & PROPRIETARY - DO NOT DISTRIBUTE</p>
              </div>
            </div>
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
