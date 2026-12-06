"use client";
import { useActionState } from "react";
import { login, type FormState } from "@/app/admin/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(login, {});
  return (
    <form className="a-form" action={action}>
      <div className="a-field">
        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" autoComplete="username" required autoFocus={!state.email} defaultValue={state.email} key={state.email} />
      </div>
      <div className="a-field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required autoFocus={Boolean(state.email)} />
      </div>
      {state.error && <p className="a-error" role="alert">{state.error}</p>}
      <button className="a-btn primary block" type="submit" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
