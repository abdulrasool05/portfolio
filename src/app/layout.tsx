import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { FloatingSocialPill } from '@/components/ui/FloatingSocialPill';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Abdul Rafay Rasool — Software Engineering Portfolio',
  description:
    'Interactive developer portfolio of Abdul Rafay Rasool, Software Engineering (Co-op) student at the University of Ottawa. Showcasing full-stack projects, database systems, machine learning work, and co-op experience.',
  keywords: [
    'Abdul Rafay Rasool',
    'Software Engineer',
    'University of Ottawa',
    'Full-Stack Developer',
    'Portfolio',
    'Next.js',
    'TypeScript',
    'Kotlin',
    'Spring Boot',
    'PostgreSQL',
  ],
  openGraph: {
    title: 'Abdul Rafay Rasool — Software Engineering Portfolio',
    description:
      'Software Engineering (Co-op) student at uOttawa building full-stack platforms, database systems, and ML pipelines.',
    type: 'website',
    locale: 'en_CA',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <ThemeProvider>
          <div aria-hidden="true" className="atmospheric-grain" />
          <ScrollProgress />
          <Navbar />
          <FloatingSocialPill />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
