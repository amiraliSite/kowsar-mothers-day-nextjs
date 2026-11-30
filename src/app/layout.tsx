import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'کوثرِ نور | ولادت حضرت فاطمه زهرا (س) و روز مادر — AMIR KING',
  description:
    'تجربه‌ای نورانی و دوزبانه به مناسبت ولادت حضرت فاطمه زهرا (س) و روز مادر همراه با استودیو ساخت کارت هدیه و رواق دل‌نوشته‌ها — طراحی‌شده با Next.js توسط AMIR KING.',
  openGraph: {
    title: 'Kowsar Light | Wiladat Hazrat Fatemeh Zahra (SA) & Mother’s Day',
    description:
      'Luminous bilingual Next.js celebration of Hazrat Fatemeh Zahra (SA) and Mother’s Day with custom PNG card studio by AMIR KING.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@300;400;500;600;700&family=Vazirmatn:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#E6BE74]/30 selection:text-[#E6BE74]">
        {children}
      </body>
    </html>
  );
}
