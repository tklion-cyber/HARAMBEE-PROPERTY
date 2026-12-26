"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Building2, Home, MapPin, Store, LoaderCircle, ShieldCheck } from "lucide-react";
import { PageShell } from "../../components/page-shell";
import { getSupabaseClient } from "../../lib/supabase/client";

const categories=[{icon:Store,title:"Retail & shops",text:"Spaces for storefronts, shops and customer-facing businesses.",href:"/catalog/shops"},{icon:Home,title:"Residential",text:"Living spaces for a range of residential needs.",href:"/catalog/residential"},{icon:Building2,title:"Offices",text:"Workspaces, suites and professional premises.",href:"/catalog/offices"},{icon:MapPin,title:"Other & mixed-use",text:"Explore other property uses and multi-purpose opportunities.",href:"/catalog/land"}];
const demoListings:Listing[]=[
{id:"demo-a",asset_code:"HP-RES-021",title:"Garden-view city apartment",property_type:"Residential",purpose:"rent",public_description:"Bright open-plan residence with a fitted kitchen, balcony outlook, secure access and a comfortable living area.",region:"Oromia",city:"Bishoftu",public_location:"University district",floor_area_sqm:112,bedrooms:2,bathrooms:2,rent_amount:24500,sale_amount:null,currency:"ETB",created_at:"2026-12-20",image_url:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"},
{id:"demo-b",asset_code:"HP-RES-022",title:"Contemporary family residence",property_type:"Residential",purpose:"rent",public_description:"A spacious family-style layout with connected living and dining spaces and a calm contemporary interior.",region:"Oromia",city:"Bishoftu",public_location:"Lakeside area",floor_area_sqm:148,bedrooms:3,bathrooms:2,rent_amount:38500,sale_amount:null,currency:"ETB",created_at:"2026-12-19",image_url:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"},
{id:"demo-c",asset_code:"HP-COM-014",title:"Modern commercial suite",property_type:"Office",purpose:"rent",public_description:"A flexible professional space suitable for a small office, consultancy or customer-facing service.",region:"Oromia",city:"Bishoftu",public_location:"Central business area",floor_area_sqm:96,bedrooms:null,bathrooms:null,rent_amount:32000,sale_amount:null,currency:"ETB",created_at:"2026-12-18",image_url:"https://images.unsplash.com/photo-1768638687896-35bde623d532?auto=format&fit=crop&w=1400&q=85"},
{id:"demo-d",asset_code:"HP-RES-023",title:"Bright one-bedroom apartment",property_type:"Residential",purpose:"rent",public_description:"A compact residence with a bright lounge, practical kitchen and easy-to-maintain layout.",region:"Oromia",city:"Bishoftu",public_location:"Residential quarter",floor_area_sqm:68,bedrooms:1,bathrooms:1,rent_amount:16500,sale_amount:null,currency:"ETB",created_at:"2026-12-17",image_url:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85"}
];
type Listing={id:string;asset_code:string;title:string;property_type:string;purpose:string;public_description:string|null;region:string|null;city:string|null;public_location:string|null;floor_area_sqm:number|null;bedrooms:number|null;bathrooms:number|null;rent_amount:number|null;sale_amount:number|null;currency:string;created_at:string;image_url?:string};

export default function PropertiesPage(){
 const [listings,setListings]=useState<Listing[]>([]);
 const [loading,setLoading]=useState(true);
 const [connected,setConnected]=useState(false);
 const [error,setError]=useState("");
 const [filter,setFilter]=useState("All");
 const [search,setSearch]=useState("");
 const [sort,setSort]=useState("newest");
 const filtered=useMemo(()=>{const rows=listings.filter(item=>(filter==="All"||item.property_type.toLowerCase()===filter.toLowerCase())&&[item.title,item.asset_code,item.city,item.public_location,item.public_description].filter(Boolean).join(" ").toLowerCase().includes(search.toLowerCase()));return rows.sort((a,b)=>sort==="price-low"?Number(a.rent_amount??a.sale_amount??0)-Number(b.rent_amount??b.sale_amount??0):sort==="price-high"?Number(b.rent_amount??b.sale_amount??0)-Number(a.rent_amount??a.sale_amount??0):new Date(b.created_at).getTime()-new Date(a.created_at).getTime());},[listings,filter,search,sort]);
 useEffect(()=>{
  let active=true;
  const load=async()=>{
   const supabase=getSupabaseClient();
   if(!supabase){if(active){setConnected(false);setListings(demoListings);setLoading(false);}return;}
   const {data,error:queryError}=await supabase.from("public_property_listings").select("*").order("created_at",{ascending:false});
   if(!active)return;
   setConnected(Boolean(data?.length) && !queryError);
   if(queryError)setError("Approved listings could not be loaded. Please try again later.");
   else setListings(data?.length?(data as Listing[]):demoListings);
   setLoading(false);
  };
  void load();
  return()=>{active=false;};
 },[]);
 const money=(amount:number|null,currency:string)=>amount===null?"Price on request":new Intl.NumberFormat("en-ET",{style:"currency",currency:currency||"ETB",maximumFractionDigits:0}).format(amount);
 return <PageShell>
  <section className="inner-hero"><span className="eyebrow-line"><i/> PROPERTY DIRECTORY</span><h1>Find a space<br/><em>that fits your purpose.</em></h1><p>Explore university-approved rental and sale properties. Only listings approved for public display appear here.</p><div className="inner-hero-meta"><span>RENTAL & PROPERTY INFORMATION</span><span>UNIVERSITY-APPROVED LISTINGS</span></div></section>
  <section className="section-wrap detail-section"><div className="section-intro"><div><span className="section-kicker">01 / BROWSE BY USE</span><h2>Different spaces.<br/><em>One starting point.</em></h2></div><p>Choose a category to understand the kinds of spaces the platform is designed to present.</p></div><div className="use-grid">{categories.map((x,i)=><Link className="use-category-link" href={x.href} key={x.title}><span>0{i+1}</span><x.icon size={24}/><h3>{x.title}</h3><p>{x.text}</p><b>Explore category <ArrowRight size={14}/></b></Link>)}</div></section>
  <section className="section-wrap live-listings">
   <div className="section-intro"><div><span className="section-kicker">02 / AVAILABLE PROPERTIES</span><h2>Approved listings<br/><em>from the university.</em></h2></div><p>Listing visibility, availability and pricing are controlled by authorized university staff. Sample cards and photos appear until verified university listings are connected.</p></div>
   <div className="property-discovery-tools"><label className="property-search"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by property, location or code" aria-label="Search properties"/></label><label className="property-sort">Sort by<select value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Recently added</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div><div className="listing-filter-row">{["All","Residential","Commercial","Office","Accommodation","Land"].map(item=><button key={item} className={filter===item?"active":""} onClick={()=>setFilter(item)}>{item}</button>)}</div><p className="property-results-count" aria-live="polite">{loading?"Finding properties…":`${filtered.length} ${filtered.length===1?"property":"properties"} found`}</p>
   {loading&&<div className="listing-empty"><LoaderCircle className="login-spinner"/><p>Loading approved listings…</p></div>}
   {!loading&&error&&<div className="listing-empty" role="alert"><p>{error}</p></div>}
   {!loading&&!error&&filtered.length>0&&<div className="live-listing-grid">{filtered.map(item=><article className="live-listing-card" key={item.id}>{item.image_url&&<img className="directory-listing-image" src={item.image_url} alt={item.title+" illustrative property photograph"} loading="lazy" />}<div className="live-listing-top"><span>{item.asset_code}</span><span>{item.purpose==="sale"?"FOR SALE":item.purpose==="both"?"RENT / SALE":"FOR RENT"}</span></div><h3>{item.title}</h3><p>{item.public_description||"University-approved property listing."}</p><div className="live-listing-facts"><span><MapPin size={14}/>{[item.public_location,item.city,item.region].filter(Boolean).join(", ")||"Location available on enquiry"}</span>{item.floor_area_sqm&&<span>{item.floor_area_sqm} m²</span>}{item.bedrooms!==null&&<span>{item.bedrooms} bedrooms</span>}{item.bathrooms!==null&&<span>{item.bathrooms} bathrooms</span>}</div><strong>{item.purpose==="sale"?money(item.sale_amount,item.currency):money(item.rent_amount,item.currency)+(item.rent_amount===null?"":" / month")}</strong><Link href={"/catalog/"+(item.property_type.toLowerCase()==="residential"?"residential":item.property_type.toLowerCase()==="office"?"offices":item.property_type.toLowerCase()==="commercial"?"commercial":"land")+"/"+(item.asset_code==="HP-RES-021"?"garden-view-apartment":item.asset_code==="HP-RES-022"?"family-residence":item.asset_code==="HP-RES-023"?"one-bedroom-home":item.asset_code==="HP-COM-014"?"modern-office-suite":"development-parcel")}>View full details <ArrowRight size={14}/></Link></article>)}</div>}
   {!loading&&!error&&filtered.length===0&&<div className="listing-empty"><Building2/><b>{connected?(search?"No matching properties found":"No approved listings in this category yet"):"Property listings are not connected yet"}</b><p>{connected?(search?"Try a different keyword or clear your search.":"When the university approves a property for publication, it will appear here."):"The website will display verified university listings once the administrator connects the database and imports approved property records."}</p><Link href="/contact">Ask about property availability <ArrowRight size={13}/></Link></div>}
  {!connected&&<p className="rental-demo-disclaimer"><ShieldCheck size={15}/> Demo catalogue only: photos, descriptions and ETB prices are illustrative examples, not verified Harambe University listings or confirmed availability.</p>}</section>
 </PageShell>;
}
