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
          <div className="flex flex-col md:flex-row min-h-screen">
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
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
