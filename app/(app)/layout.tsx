import { redirect } from 'next/navigation';

import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { createClient } from '@/lib/supabase/server';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');

  return (
    <div className="grid min-h-screen grid-cols-[240px_1fr]">
      <Sidebar />
      <div className="flex min-h-screen flex-col">
        <Topbar email={user.email ?? ''} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
