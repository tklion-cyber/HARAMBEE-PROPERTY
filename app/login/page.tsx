"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Building2, BriefcaseBusiness, ShieldCheck } from "lucide-react";
import { PageShell } from "../../components/page-shell";

export default function LoginPage() {
  const [role, setRole] = useState<"customer" | "employee">("customer");
  return <PageShell>
    <section className="login-page">
      <div className="login-card">
        <div className="login-brand"><span className="login-brand-mark">H</span><span>HARAMBEE PROPERTIES</span></div>
        <span className="section-kicker">ONE COMPANY · ONE ACCOUNT</span>
        <h1>Welcome back.</h1>
        <p>Sign in to the same HARAMBEE PROPERTIES platform. Your account role determines which information and tools you can access.</p>
        <div className="login-role-grid">
          <button type="button" className={"login-role "+(role==="customer"?"active":"")} onClick={()=>setRole("customer")}><Building2 size={20}/><b>Customer</b><span>Properties, rent due dates, agreements, invoices and service bookings.</span></button>
          <button type="button" className={"login-role "+(role==="employee"?"active":"")} onClick={()=>setRole("employee")}><BriefcaseBusiness size={20}/><b>Employee</b><span>Property operations, finance, payments, employees, services and reports.</span></button>
        </div>
        <div className="login-form">
          <label>Email address<input type="email" placeholder="you@example.com" autoComplete="email" /></label>
          <label>Password<input type="password" placeholder="Enter your password" autoComplete="current-password" /></label>
          <Link className="login-submit" href={role==="customer"?"/customer":"/workspace"} style={{display:"flex",alignItems:"center",justifyContent:"center",gap:9,textDecoration:"none"}}>Continue as {role==="customer"?"customer":"employee"} <ArrowRight size={16}/></Link>
        </div>
        <div className="login-demo-note"><ShieldCheck size={14} style={{display:"inline",verticalAlign:"middle",marginRight:6}}/> Preview sign-in only. Authentication, password verification, employee invitations and permission enforcement must be connected to the production identity service before launch. This demo does not collect or validate credentials.</div>
      </div>
    </section>
  </PageShell>;
}
