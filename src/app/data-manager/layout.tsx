'use client';


import { useRouter } from 'next/navigation';

import Sidebar from './components/Sidebar';
import Header from './components/Header';

export default function DataManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

 

  const handleLogout = () => {
  
    router.push('/login');
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900 flex flex-col">
      <Header title="Enterprise Data Manager" handleLogout={handleLogout} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
} 