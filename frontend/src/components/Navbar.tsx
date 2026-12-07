"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
const links=[["خانه","/"],["درباره ما","/about"],["محصولات","/products"],["ویژگی‌های فنی","/technology"],["مشخصات","/specs"],["راهنمای سفارش","/installation"],["کاربردها","/testimonials"],["تماس","/contact"]];
export default function Navbar(){
 const [open,setOpen]=useState(false);
 return <header className="site-header"><div className="container header-inner">
  <Link href="/" className="brand" aria-label="DOMIER خانه"><img src="/images/brand/logo.svg" alt="" className="brand-mark"/><span><span className="brand-name">DOMIER</span><span className="brand-sub">MAHAN PARS · CARBON PROFILES</span></span></Link>
  <nav className="nav-links" aria-label="ناوبری اصلی">{links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav>
  <a className="header-call" href="tel:03155505061"><Phone size={15}/> تماس با شرکت</a>
  <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?"بستن منو":"باز کردن منو"}>{open?<X size={20}/>:<Menu size={20}/>}</button>
  {open&&<nav className="mobile-nav">{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<a href="tel:03155505061">تماس: 03155505061</a></nav>}
 </div></header>;
}