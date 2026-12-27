"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Building2, BriefcaseBusiness, ShieldCheck, LoaderCircle } from "lucide-react";
import { PageShell } from "../../components/page-shell";
import { getSupabaseClient, isStaffRole } from "../../lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"customer" | "employee">("customer");
  const [mode, setMode] = useState<"signin" | "signup" | "reset">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const requestPasswordReset = async () => {
    setError("");
    setMessage("");
    const supabase = getSupabaseClient();
    if (!supabase) {
      setError("Account services are not configured yet. Please try again later.");
      return;
    }
    if (!email.trim()) {
      setError("Enter your account email address first.");
      return;
    }
    setBusy(true);
    try {
      const redirectTo = `${window.location.origin}/HARAMBEE-PROPERTY/reset-password/`;
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo });
      if (resetError) throw resetError;
      setMessage("If an account exists for this email, a password reset link has been sent. Check your inbox and spam folder.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not send the reset email. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    const supabase = getSupabaseClient();
    if (!supabase) {
      setError("Account services are not configured yet. The university administrator must connect the approved Supabase project first.");
      return;
    }
    if (mode === "reset") {
      await requestPasswordReset();
      return;
    }
    if (role === "employee" && mode === "signup") {
      setError("Employee accounts are invitation-only. Ask the university system administrator for an approved staff invitation.");
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: fullName.trim() } }
        });
        if (signUpError) throw signUpError;
        if (!data.session) {
          setMessage("Account request received. Check your email to confirm the account, then sign in.");
        } else {
          setMessage("Your customer account is ready. Opening your account…");
          router.replace("/customer");
        }
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (signInError) throw signInError;
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error("We could not verify the signed-in account. Please try again.");
      const { data: profile, error: profileError } = await supabase
        .from("profiles").select("role,is_active").eq("id", userData.user.id).single();
      if (profileError || !profile || !profile.is_active) {
        await supabase.auth.signOut();
        throw new Error("This account has no active HARAMBEE PROPERTY profile. Contact the university administrator.");
      }
      const staff = isStaffRole(profile.role);
      if (role === "employee" && !staff) {
        await supabase.auth.signOut();
        throw new Error("This account is not assigned an employee role. Please use Customer sign-in or contact the administrator.");
      }
      if (role === "customer" && staff) {
        router.replace("/workspace");
      } else {
        router.replace(staff ? "/workspace" : "/customer");
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign-in failed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return <PageShell>
    <section className="login-page">
      <div className="login-card">
        <div className="login-brand"><span className="login-brand-mark">H</span><span>HARAMBEE PROPERTIES</span></div>
        <span className="section-kicker">ONE COMPANY · ONE ACCOUNT</span>
        <h1>Welcome back.</h1>
        <p>Sign in to the same HARAMBEE PROPERTIES platform. Your approved account role determines which information and tools you can access.</p>
        <div className="login-role-grid">
          <button type="button" className={"login-role "+(role==="customer"?"active":"")} onClick={()=>{setRole("customer");setMode("signin");setError("");}}><Building2 size={20}/><b>Customer</b><span>Properties, rent due dates, agreements, invoices and service bookings.</span></button>
          <button type="button" className={"login-role "+(role==="employee"?"active":"")} onClick={()=>{setRole("employee");setMode("signin");setError("");}}><BriefcaseBusiness size={20}/><b>Employee</b><span>Property operations, finance, payments, services and reports.</span></button>
        </div>
        <div className="login-role-grid" aria-label="Explore demonstration">
          <button type="button" className="login-role" onClick={()=>router.push("/properties")}><Building2 size={20}/><b>Explore Client Demo</b><span>Enter the public customer experience — no account or password needed.</span></button>
          <button type="button" className="login-role" onClick={()=>router.push("/workspace?demo=employee")}><BriefcaseBusiness size={20}/><b>Explore Employee Demo</b><span>Open the staff workspace with illustrative sample records — no sign-in needed.</span></button>
        </div>
        <form className="login-form" onSubmit={submit}>
          {mode==="signup" && role==="customer" && <label>Full name<input required autoComplete="name" value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Your full name"/></label>}
          <label>Email address<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
          {mode!=="reset" && <label>Password<input required type="password" minLength={8} autoComplete={mode==="signup"?"new-password":"current-password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder={mode==="signup"?"At least 8 characters":"Your password"}/></label>}
          {error && <p className="login-feedback login-error" role="alert">{error}</p>}
          {message && <p className="login-feedback login-success" role="status">{message}</p>}
          <button className="login-submit" type={mode==="reset"?"button":"submit"} onClick={mode==="reset"?requestPasswordReset:undefined} disabled={busy}>{busy?<><LoaderCircle size={16} className="login-spinner"/> Please wait…</>:<>{mode==="signup"?"Create customer account":mode==="reset"?"Send reset link":"Sign in securely"} <ArrowRight size={16}/></>}</button>
        </form>
        <div className="login-extra-actions">{mode==="signin" && <button className="login-mode-toggle" type="button" onClick={()=>{setMode("reset");setError("");setMessage("");}}>Forgot password?</button>}{mode==="reset" && <button className="login-mode-toggle" type="button" onClick={()=>{setMode("signin");setError("");setMessage("");}}>Back to sign in</button>}{role==="customer" && mode!=="reset" && <button className="login-mode-toggle" type="button" onClick={()=>{setMode(mode==="signin"?"signup":"signin");setError("");setMessage("");}}>{mode==="signup"?"Already have an account? Sign in":"New customer? Create an account"}</button>}</div>
        <div className="login-demo-note"><ShieldCheck size={14} style={{display:"inline",verticalAlign:"middle",marginRight:6}}/> Staff access is invitation-only. Account roles and workspace permissions are managed by authorized HARAMBEE PROPERTY administrators.</div>
      </div>
    </section>
  </PageShell>;
}
