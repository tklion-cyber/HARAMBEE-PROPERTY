"use client";
import Link from "next/link";
import { ArrowUpRight, Building2, BriefcaseBusiness, CircleDollarSign, ShieldCheck, Users, Wallet } from "lucide-react";
import { PageShell } from "../../components/page-shell";

export default function DemosPage() {
  return <PageShell>
    <main className="demo-hub">
      <section className="demo-hub-hero"><span className="eyebrow-line"><i/> HARAMBE PROPERTIES / SYSTEM SHOWCASE</span><h1>Explore the systems.<br/><em>See what your business can run.</em></h1><p>Choose a working prototype to explore the experience from a different business perspective. These demonstrations use sample data and do not process real payments or store real uploads.</p></section>
      <section className="demo-hub-grid">
        <article className="demo-choice office-demo"><div className="demo-choice-top"><span>DEMO 01 / PROPERTY LEASING</span><BriefcaseBusiness size={21}/></div><div className="demo-choice-art"><div className="demo-building"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="demo-floating-tag">OFFICE · LEASING</div></div><h2>Office rental system</h2><p>A focused leasing experience for office owners and tenants — from available office spaces and monthly prices to enquiries, lease terms and occupancy.</p><ul><li><Building2/> Office inventory and availability</li><li><Users/> Tenant and lease records</li><li><CalendarDaysIcon/> Rent duration and renewals</li><li><Wallet/> Rental pricing and payment overview</li></ul><Link href="/services/rentals" className="demo-choice-link">Explore office rental demo <ArrowUpRight size={16}/></Link></article>
        <article className="demo-choice owner-demo"><div className="demo-choice-top"><span>DEMO 02 / OWNER CONTROL</span><ShieldCheck size={21}/></div><div className="demo-choice-art"><div className="demo-command-visual"><div className="demo-command-head"/><div className="demo-command-bars"><i/><i/><i/><i/></div><div className="demo-command-chart"/></div><div className="demo-floating-tag">PEOPLE · PROPERTY · FINANCE</div></div><h2>Owner supervision system</h2><p>A command center for owners to oversee employees, every client account, payment history, outstanding balances, property records, prices and image uploads.</p><ul><li><Users/> Employee supervision and performance</li><li><CircleDollarSign/> Client financial states and balances</li><li><Wallet/> Collections, receivables and payment status</li><li><Building2/> Property images, pricing and availability</li></ul><Link href="/owner" className="demo-choice-link">Explore owner command center <ArrowUpRight size={16}/></Link></article>
      </section>
      <section className="demo-role-section">
        <div className="demo-role-heading"><span>ROLE-BASED PREVIEW ACCESS</span><h2>Explore the university<br/><em>operations roles.</em></h2><p>These are demo profiles, not real staff accounts. Select a role to open the same workspace with role-labelled sample context. No password or real employee credentials are used.</p></div>
        <div className="demo-role-grid">
          <Link href="/workspace?demo=director" className="demo-role-card"><span>01 / LEADERSHIP</span><b>Property Director</b><small>Portfolio overview, campus performance, approvals and risk exceptions.</small><i>Open director demo ↗</i></Link>
          <Link href="/workspace?demo=property" className="demo-role-card"><span>02 / ASSET OPERATIONS</span><b>Property Officer</b><small>Property register, listing readiness, viewings, tenants and agreements.</small><i>Open property demo ↗</i></Link>
          <Link href="/workspace?demo=finance" className="demo-role-card"><span>03 / FINANCE</span><b>Finance Officer</b><small>Rent schedules, receivables, receipt checks and reconciliation queues.</small><i>Open finance demo ↗</i></Link>
          <Link href="/workspace?demo=maintenance" className="demo-role-card"><span>04 / FACILITIES</span><b>Maintenance Officer</b><small>Inspections, work orders, priorities, assignments and completion checks.</small><i>Open maintenance demo ↗</i></Link>
          <Link href="/workspace?demo=sales" className="demo-role-card"><span>05 / TRANSACTIONS</span><b>Sales Officer</b><small>Buyer enquiries, offer stages, due diligence and approval tracking.</small><i>Open sales demo ↗</i></Link>
          <Link href="/workspace?demo=auditor" className="demo-role-card"><span>06 / GOVERNANCE</span><b>Internal Auditor</b><small>Read-only review concept for records, exceptions and audit history.</small><i>Open auditor demo ↗</i></Link>
          <Link href="/customer?demo=client" className="demo-role-card demo-role-customer"><span>07 / CUSTOMER PORTAL</span><b>Tenant / Customer</b><small>Personal property enquiries, agreement overview, payment schedule and service requests.</small><i>Open customer demo ↗</i></Link>
        </div>
      </section>
      <section className="demo-hub-note"><ShieldCheck size={18}/><span><b>Safe demonstration environment</b><small>All names, accounts, balances and activity are sample data. Real authentication, file storage, employee records, bank balances and payment integrations are not connected.</small></span></section>
    </main>
    <style jsx>{`
      .demo-hub{padding:70px max(6vw,24px) 90px;background:#f7f6f1;color:#1b3549}.demo-hub-hero{max-width:820px;margin:0 auto 48px;text-align:center}.demo-hub-hero h1{font:800 clamp(36px,5vw,64px)/1.08 Manrope,sans-serif;letter-spacing:-2px;margin:24px 0 17px}.demo-hub-hero h1 em{font-style:normal;color:#367da8}.demo-hub-hero p{max-width:650px;margin:auto;color:#728391;font-size:14px;line-height:1.8}.demo-hub-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;max-width:1100px;margin:auto}.demo-choice{background:white;border:1px solid #e5e9e8;border-radius:15px;padding:25px;box-shadow:0 12px 35px #17364b08}.demo-choice-top{display:flex;justify-content:space-between;align-items:center;color:#71899a;font-size:9px;letter-spacing:1.3px;font-weight:700}.demo-choice-top svg{color:#427d9f}.demo-choice-art{height:180px;background:linear-gradient(135deg,#e6eef0,#f7f5ed);border-radius:10px;margin:18px 0 22px;position:relative;display:grid;place-items:center;overflow:hidden}.demo-building{height:130px;width:160px;background:linear-gradient(90deg,#244e67,#6c91a2);clip-path:polygon(12% 0,88% 0,100% 100%,0 100%);display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:18px 23px 0;box-shadow:0 12px 30px #153c5630}.demo-building i{background:#d6e6e9;opacity:.9;height:18px;border-radius:2px}.demo-floating-tag{position:absolute;bottom:15px;right:15px;background:#fff;padding:8px 11px;border-radius:5px;font-size:8px;letter-spacing:1px;color:#476c80;font-weight:700;box-shadow:0 4px 12px #123b5a10}.demo-command-visual{width:230px;height:132px;border-radius:9px;background:#173b56;padding:15px;box-shadow:0 12px 30px #153c5630;display:grid;grid-template-columns:1fr 1fr;gap:10px}.demo-command-head{grid-column:span 2;height:12px;width:60%;background:#b7d6d3;border-radius:3px}.demo-command-bars{display:flex;align-items:end;gap:6px;padding:4px}.demo-command-bars i{width:22px;background:#83b9a8;border-radius:3px 3px 0 0;height:35%}.demo-command-bars i:nth-child(2){height:70%}.demo-command-bars i:nth-child(3){height:52%}.demo-command-bars i:nth-child(4){height:88%}.demo-command-chart{border:1px solid #64859a;border-radius:5px;background:linear-gradient(160deg,transparent 45%,#8fc4b2 46%,#8fc4b2 49%,transparent 50%)}.demo-choice h2{font:800 24px Manrope;margin:0 0 10px;letter-spacing:-.7px}.demo-choice>p{font-size:12px;line-height:1.75;color:#758693;min-height:64px}.demo-choice ul{list-style:none;padding:0;margin:20px 0 24px;display:grid;gap:12px}.demo-choice li{display:flex;align-items:center;gap:10px;font-size:11px;color:#526b7c}.demo-choice li svg{width:15px;color:#4c8d80}.demo-choice-link{display:flex;align-items:center;justify-content:space-between;padding:14px 15px;border-radius:7px;background:#173f5c;color:#fff;text-decoration:none;font-size:11px;font-weight:700}.owner-demo .demo-choice-link{background:#2e765f}.demo-hub-note{max-width:1100px;margin:24px auto 0;border:1px solid #dce9e2;background:#f0f7f2;border-radius:9px;padding:16px;display:flex;gap:12px;color:#5d8c75}.demo-hub-note span{display:grid;gap:4px}.demo-hub-note b{font-size:11px;color:#406f59}.demo-hub-note small{font-size:10px;line-height:1.6;color:#789384}@media(max-width:720px){.demo-hub{padding:48px 16px 60px}.demo-hub-hero h1{font-size:37px;letter-spacing:-1.5px}.demo-hub-grid{grid-template-columns:1fr;gap:14px}.demo-choice{padding:18px}.demo-choice>p{min-height:0}.demo-choice-art{height:150px}}

      .demo-hub{width:min(1240px,calc(100% - 64px));margin:0 auto;padding:clamp(38px,6vw,78px) 0 86px;background:transparent!important;color:#eef7ff!important}
      .demo-hub-hero{max-width:760px;margin:0 0 42px;text-align:left}
      .demo-hub-hero h1{font:800 clamp(42px,6vw,70px)/1.02 Manrope,sans-serif;letter-spacing:-.065em;margin:20px 0}
      .demo-hub-hero h1 em{color:#7bdcff!important}
      .demo-hub-hero p{max-width:62ch;color:#c2d4e2!important;font-size:15px;line-height:1.8}
      .demo-hub-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
      .demo-choice{background:linear-gradient(145deg,rgba(31,55,77,.94),rgba(10,27,45,.97))!important;border:1px solid rgba(123,190,226,.22)!important;border-radius:18px;padding:clamp(20px,3vw,30px);box-shadow:0 18px 48px rgba(0,0,0,.25)}
      .demo-choice-top{color:#8ebbd5}.demo-choice-top svg{color:#7bdcff}
      .demo-choice-art{background:linear-gradient(135deg,#102d45,#1b4661);border:1px solid rgba(123,190,226,.2);border-radius:13px}
      .demo-floating-tag{background:#0d263b;color:#bcecff;border:1px solid rgba(123,220,255,.25)}
      .demo-choice h2{font-size:clamp(22px,2.2vw,27px);line-height:1.2;color:#f4f9fd}
      .demo-choice>p{min-height:0;color:#b6cad9;font-size:13px;line-height:1.75}
      .demo-choice ul{gap:11px}.demo-choice li{font-size:12px;color:#d0dfeb}.demo-choice li svg{color:#7bdcff}
      .demo-choice-link{min-height:46px;padding:12px 15px;border-radius:10px;background:linear-gradient(110deg,#0878df,#0891b2);font-size:12px}
      .owner-demo .demo-choice-link{background:linear-gradient(110deg,#0878df,#0891b2)}
      .demo-role-section{max-width:none;margin:50px 0 26px;padding:clamp(22px,4vw,38px);border:1px solid rgba(123,190,226,.24);border-radius:20px;background:linear-gradient(145deg,rgba(12,37,59,.88),rgba(5,21,37,.94));box-shadow:0 20px 54px rgba(0,0,0,.2)}
      .demo-role-heading{max-width:700px;margin:0 0 26px;text-align:left}
      .demo-role-heading>span{font-size:10px;letter-spacing:1.5px;font-weight:800;color:#7bdcff}
      .demo-role-heading h2{font:800 clamp(30px,4vw,46px)/1.08 Manrope,sans-serif;color:#f2f8fd;margin:12px 0}
      .demo-role-heading h2 em{font-style:normal;color:#7bdcff}
      .demo-role-heading p{font-size:13px;line-height:1.75;color:#b4c9d9}
      .demo-role-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
      .demo-role-card{min-height:168px;padding:18px;border-radius:13px;background:linear-gradient(145deg,rgba(23,61,88,.82),rgba(7,25,43,.94));border:1px solid rgba(123,190,226,.2);text-decoration:none}
      .demo-role-card>span{font-size:9px;letter-spacing:1.1px;color:#8ec9e8;font-weight:800}
      .demo-role-card>b{font:700 16px Manrope;color:#f3f9ff}
      .demo-role-card>small{font-size:11px;line-height:1.6;color:#b4c9d9;flex:1}
      .demo-role-card>i{font-size:11px;font-style:normal;font-weight:700;color:#7bdcff}
      .demo-role-customer{border-color:rgba(72,214,154,.32);background:linear-gradient(145deg,rgba(20,74,68,.7),rgba(7,30,40,.94))}
      .demo-hub-note{max-width:none;margin:24px 0 0;border:1px solid rgba(72,214,154,.25);background:rgba(20,74,68,.22);border-radius:12px;padding:17px;display:flex;gap:12px;color:#8be8bd}
      .demo-hub-note b{font-size:12px;color:#c4f5dd}.demo-hub-note small{font-size:11px;line-height:1.6;color:#b3cfc5}
      @media(max-width:800px){.demo-hub{width:calc(100% - 32px);padding:44px 0 60px}.demo-role-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:560px){.demo-hub-grid{grid-template-columns:1fr}.demo-role-grid{grid-template-columns:1fr}.demo-role-card{min-height:140px}.demo-hub-hero h1{font-size:40px}}
    `}</style>
  </PageShell>;
}
function CalendarDaysIcon(){return <span style={{fontSize:14,lineHeight:1}}>◷</span>}
