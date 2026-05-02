import Sidebar from '@/components/layout/sidebar';
import Background from '@/components/layout/background';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Background />
      <Sidebar />
      <main className="flex-1 pb-20 md:pb-0 md:pl-20">
        {children}
      </main>
    </div>
  );
}
