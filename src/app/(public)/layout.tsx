import { Header } from '@/components/layout/header';

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        {children}
      </main>
    </div>
  );
}
