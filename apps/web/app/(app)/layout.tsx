"use client";
import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import "./app.css";

export default function AppLayout({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [audience, setAudience] = useState<"male" | "female">("male");
  useEffect(() => { const saved = window.localStorage.getItem("parfumico-audience"); if (saved === "female" || saved === "male") setAudience(saved); }, []);
  const logo = audience === "female" ? "/images/parfumico-emblem.png" : "/images/parfumico-emblem-male.png";
  return <div className={`app-shell ${collapsed ? "sidebar-collapsed" : ""}`}><aside className="sidebar"><div className="sidebar-top"><Link className="app-logo" href="/dashboard"><img className="nav-logo" src={logo} alt={`${audience} fragrance profile`} /><span className="logo-label">PARFUMICO</span></Link><button className="collapse-button" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}>{collapsed ? "›" : "‹"}</button></div><nav><p className="nav-label">YOUR SPACE</p><Link href="/dashboard"><span className="nav-icon">⌂</span><span>Overview</span></Link><Link href="/collection"><span className="nav-icon">▦</span><span>My collection</span></Link><Link href="/wishlist"><span className="nav-icon">♡</span><span>Wishlist</span></Link><p className="nav-label nav-label-spaced">DISCOVER</p><Link href="/perfumes"><span className="nav-icon">✦</span><span>Explore perfumes</span></Link></nav><div className="profile-chip"><span className="avatar">A</span><span className="profile-copy"><strong>Aqib</strong><small>Fragrance lover</small></span><span className="dots">•••</span></div></aside><main className="app-main"><header className="app-topbar"><div className="mobile-logo">PARFUMICO</div><div className="top-actions"><button className="icon-button" aria-label="Search">⌕</button><button className="icon-button" aria-label="Notifications">♢</button><span className="top-avatar">A</span></div></header>{children}</main></div>;
}
