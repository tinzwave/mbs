import Link from "next/link";
import { Mark } from "@/components/icons";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { logout } from "../actions";
import AdminNav from "@/components/admin/AdminNav";
import { Icon, Notice } from "@/components/admin/ui";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="a-shell">
      <aside className="a-side">
        <Link className="a-brand" href="/admin"><Mark /><span><b>MBS Group</b><small>Admin panel</small></span></Link>
        <AdminNav />
        <div className="a-sidefoot">
          <Link href="/" target="_blank"><Icon name="external" size={16} />View website</Link>
          <form action={logout}><button type="submit"><Icon name="out" size={16} />Sign out</button></form>
        </div>
      </aside>
      <main className="a-main" id="main">
        {!db() && (
          <Notice kind="warn">The database is not connected. Add <code>SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> in Vercel and redeploy. Until then nothing can be saved.</Notice>
        )}
        {children}
      </main>
    </div>
  );
}
