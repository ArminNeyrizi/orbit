import type { ReactNode } from 'react';
import { RootProvider } from 'fumadocs-ui/provider/next';
import '@fontsource-variable/vazirmatn';
import './globals.css';
export const metadata = { title: 'Orbit | مرکز اشتراک‌های دیجیتال', description: 'فروشگاه، مشاور و مدیریت اشتراک‌های دیجیتال؛ نسخه نمایشی.' };
export default function Layout({children}:{children:ReactNode}) {
 return <html lang="fa" dir="rtl" suppressHydrationWarning><body className="flex flex-col min-h-screen"><RootProvider>{children}</RootProvider></body></html>;
}