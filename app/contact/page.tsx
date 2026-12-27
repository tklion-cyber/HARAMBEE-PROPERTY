"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, MessageCircle, ShieldCheck, Send, LoaderCircle } from "lucide-react";
import { PageShell } from "../../components/page-shell";
import { getSupabaseClient } from "../../lib/supabase/client";

export default function ContactPage(){
 const [type,setType]=useState("property");
 const [name,setName]=useState("");
 const [email,setEmail]=useState("");
 const [phone,setPhone]=useState("");
 const [message,setMessage]=useState("");
 const [consent,setConsent]=useState(false);
 const [busy,setBusy]=useState(false);
 const [feedback,setFeedback]=useState("");
 const [failed,setFailed]=useState(false);

 useEffect(()=>{
  const params=new URLSearchParams(window.location.search);
  const requested=params.get("service")||params.get("type");
  const map:Record<string,string>={property:"property",rental:"rental",sale:"sale",ev_charging:"ev_charging","ev-charging":"ev_charging",car_wash:"car_wash","car-wash":"car_wash",general:"general"};
  if(requested&&map[requested])setType(map[requested]);
  const reference=params.get("reference");
  const serviceLabel=map[requested||""]==="ev_charging"?"EV charging":map[requested||""]==="car_wash"?"car wash":map[requested||""]==="rental"?"rental":map[requested||""]==="sale"?"property sale":"property";
  if(reference)setMessage("I am enquiring about listing "+reference+". Please confirm its current availability, verified details and the next steps.");
  else if(requested)setMessage("I would like information about "+serviceLabel+". Please share the available locations, service details and the next steps.");
 },[]);

 const submit=async(event:FormEvent<HTMLFormElement>)=>{
  event.preventDefault();setFeedback("");setFailed(false);
  const supabase=getSupabaseClient();
  if(!supabase){setFailed(true);setFeedback("The enquiry service is not connected yet. Please try again after the university administrator configures the platform.");return;}
  setBusy(true);
  try{
   const {data:{user}}=await supabase.auth.getUser();
   const {error}=await supabase.from("inquiries").insert({
    user_id:user?.id||null,name:name.trim(),email:email.trim(),phone:phone.trim()||null,
    inquiry_type:type,message:message.trim(),consent_at:new Date().toISOString(),status:"new"
   });
   if(error)throw error;
   setFeedback("Your enquiry has been submitted successfully. The responsible team can now review it.");
   setName("");setEmail("");setPhone("");setMessage("");setConsent(false);
  }catch(cause){
   setFailed(true);setFeedback(cause instanceof Error?cause.message:"Your enquiry could not be submitted. Please try again.");
  }finally{setBusy(false);}
 };

 return <PageShell>
  <section className="inner-hero"><span className="eyebrow-line"><i/> CONTACT / ENQUIRIES</span><h1>Start with a<br/><em>clear conversation.</em></h1><p>Have a question about a property, rental space or service? Send an enquiry to the responsible team.</p><div className="inner-hero-meta"><span>PROPERTY ENQUIRIES</span><span>SERVICE INFORMATION</span></div></section>
  <section className="section-wrap contact-layout">
   <div><span className="section-kicker">01 / HOW CAN WE HELP?</span><h2>Let’s direct your<br/><em>enquiry correctly.</em></h2><p>Share only the information needed to respond. Do not submit identity documents, bank details or confidential financial information through this form.</p><div className="contact-assurance"><ShieldCheck/><span><b>Privacy-conscious enquiry</b><small>Your message is recorded for the responsible service team. Avoid including sensitive documents or payment credentials.</small></span></div>
    <div className="contact-options"><Link href="/properties"><Building2/><span><b>Property directory</b><small>Browse property categories and listing information.</small></span><ArrowRight/></Link><Link href="/services"><MessageCircle/><span><b>Service information</b><small>Learn about EV charging, car wash and property services.</small></span><ArrowRight/></Link></div>
   </div>
   <form className="contact-enquiry-form" onSubmit={submit}>
    <span className="section-kicker">02 / SEND AN ENQUIRY</span><h3>How can we help?</h3>
    <label>Enquiry type<select required value={type} onChange={e=>setType(e.target.value)}><option value="property">Property information</option><option value="rental">Rental enquiry</option><option value="sale">Property sale enquiry</option><option value="ev_charging">EV charging</option><option value="car_wash">Car wash</option><option value="general">General enquiry</option></select></label>
    <label>Full name<input required value={name} onChange={e=>setName(e.target.value)} autoComplete="name" placeholder="Your full name"/></label>
    <label>Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com"/></label>
    <label>Phone number <span>(optional)</span><input value={phone} onChange={e=>setPhone(e.target.value)} autoComplete="tel" placeholder="+251…"/></label>
    <label>Your message<textarea required minLength={10} rows={5} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell us what you need help with…"/></label>
    <label className="contact-consent"><input type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)}/> I agree that HARAMBEE PROPERTY may use these details to respond to this enquiry.</label>
    {feedback&&<p className={"contact-feedback "+(failed?"error":"success")} role={failed?"alert":"status"}>{feedback}</p>}
    <button className="public-btn-primary" type="submit" disabled={busy||!consent}>{busy?<><LoaderCircle className="login-spinner" size={16}/> Sending…</>:<>Submit enquiry <Send size={15}/></>}</button>
    <small className="contact-form-note">Submission requires the university’s Supabase enquiry service to be configured.</small>
   </form>
  </section>
 </PageShell>;
}
