import { redirect } from "next/navigation";
import { Mark } from "@/components/icons";
import { isAdmin } from "@/lib/auth";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="adm-login">
      <div className="adm-card">
        <Mark />
        <h1>MBS Admin</h1>
        <p>Enter the admin password to manage registrations, businesses and articles.</p>
        <LoginForm />
      </div>
    </main>
  );
}
