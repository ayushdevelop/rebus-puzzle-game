import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rebus — Daily Puzzle',
  description: 'A daily emoji rebus puzzle game. Decode the pictures, type the answer.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased" style={{ background: 'var(--bg)' }}>
        <div className="mx-auto max-w-md min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
