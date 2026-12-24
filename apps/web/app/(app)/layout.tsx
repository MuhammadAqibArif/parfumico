import Link from "next/link";
import { ReactNode } from "react";
import "./app.css";

export default function AppLayout({ children }: { children: ReactNode }) {
  return <div className="app-shell"><aside className="sidebar"><Link className="app-logo" href="/dashboard"><span className="mini-mark">✦</span><span>PARFUMICO</span></Link><nav><p className="nav-label">YOUR SPACE</p><Link href="/dashboard">Overview</Link><Link href="/collection">My collection</Link><Link href="/wishlist">Wishlist</Link><p className="nav-label nav-label-spaced">DISCOVER</p><Link href="/perfumes">Explore perfumes</Link></nav><div className="profile-chip"><span className="avatar">A</span><span><strong>Aqib</strong><small>Fragrance lover</small></span><span className="dots">•••</span></div></aside><main className="app-main"><header className="app-topbar"><div className="mobile-logo">PARFUMICO</div><div className="top-actions"><button className="icon-button" aria-label="Search">⌕</button><button className="icon-button" aria-label="Notifications">♢</button><span className="top-avatar">A</span></div></header>{children}</main></div>;
}
