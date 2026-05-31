import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Encuesta Live . 04',
  description: 'Real-time polling demo with WebSocket fanout',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: 'html,body{font-family:Arial,Helvetica,sans-serif;}' }} />
      </head>
      <body className="bg-slate-50 antialiased">{children}</body>
    </html>
  );
}
