"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LoaderCircle, ShieldCheck } from "lucide-react";
import { PageShell } from "../../components/page-shell";
import { getSupabaseClient } from "../../lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (password.length < 8) {
      setError("Choose a password with at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }
    const supabase = getSupabaseClient();
    if (!supabase) {
      setError("Account services are not configured. Please try again later.");
      return;
    }
    setBusy(true);
    try {
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) throw updateError;
      setMessage("Your password has been updated. You can now sign in.");
      window.setTimeout(() => router.replace("/login"), 1400);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not update your password. Request a fresh reset email and try again.");
    } finally {
      setBusy(false);
    }
  };

  return <PageShell>
    <section className="login-page">
      <div className="login-card">
        <div className="login-brand"><span className="login-brand-mark">H</span><span>HARAMBEE PROPERTIES</span></div>
        <span className="section-kicker">ACCOUNT SECURITY</span>
        <h1>Choose a new password.</h1>
        <p>Enter a new password for your HARAMBE PROPERTY account. Use at least 8 characters.</p>
        <form className="login-form" onSubmit={submit}>
          <label>New password<input required type="password" minLength={8} autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>
          <label>Confirm new password<input required type="password" minLength={8} autoComplete="new-password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} placeholder="Enter it again"/></label>
          {error && <p className="login-feedback login-error" role="alert">{error}</p>}
          {message && <p className="login-feedback login-success" role="status">{message}</p>}
          <button className="login-submit" type="submit" disabled={busy}>{busy?<><LoaderCircle size={16} className="login-spinner"/> Updating…</>:<>Update password <ArrowRight size={16}/></>}</button>
        </form>
        <div className="login-demo-note"><ShieldCheck size={14} style={{display:"inline",verticalAlign:"middle",marginRight:6}}/> Never share your password or reset link with anyone.</div>
      </div>
    </section>
  </PageShell>;
}
