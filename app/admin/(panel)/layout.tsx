import Link from "next/link";
import { Mark } from "@/components/icons";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { logout } from "../actions";
import AdminNav from "@/components/admin/AdminNav";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <Link className="adm-brand" href="/admin"><Mark /><span><b>MBS Admin</b><small>Group of Companies</small></span></Link>
        <AdminNav />
        <div className="adm-foot">
          <Link href="/" target="_blank">View website ↗</Link>
          <form action={logout}><button type="submit">Sign out</button></form>
        </div>
      </aside>
      <main className="adm-main" id="main">
        {!db() && (
          <p className="adm-warn">Supabase is not connected yet. Set <code>SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> in Vercel, then redeploy. Until then nothing can be saved.</p>
        )}
        {children}
      </main>
    </div>
  );
}
