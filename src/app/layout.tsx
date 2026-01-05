import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ExpenseProvider } from '@/context/ExpenseContext';
import Navigation from '@/components/Navigation';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'ExpenseTracker - Track Your Spending',
  description:
    'A modern expense tracking application to help you manage your personal finances.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-gray-50`}>
        <ExpenseProvider>
          <Navigation />
          <main className="min-h-[calc(100vh-4rem)]">{children}</main>
        </ExpenseProvider>
      </body>
    </html>
  );
}
