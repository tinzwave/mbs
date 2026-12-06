import { redirect } from "next/navigation";
import { Mark } from "@/components/icons";
import { isAdmin } from "@/lib/auth";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="a-login">
      <div className="a-logincard">
        <div className="a-loginbrand"><Mark /><span><b>MBS Group</b><small>Admin panel</small></span></div>
        <h1>Sign in</h1>
        <p>Manage class registrations, businesses and articles.</p>
        <LoginForm />
      </div>
      <p className="a-loginfoot">© MBS Group of Companies</p>
    </main>
  );
}
