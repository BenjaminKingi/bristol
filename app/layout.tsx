import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientScript from './components/ClientScript';
import { TicketProvider } from './contexts/TicketContext';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hospital Helpdesk System",
  description: "Comprehensive IT support and helpdesk management system for healthcare facilities",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <TicketProvider>
          {children}
        </TicketProvider>
        <ClientScript />
        <footer className="fixed bottom-0 right-0 p-2 text-xs text-gray-400 pointer-events-none">
          Developed by Benjamin K. Onchaga
        </footer>
      </body>
    </html>
  )
}
