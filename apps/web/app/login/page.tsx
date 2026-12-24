"use client";
import { useEffect, useState } from "react";
type Audience = "male" | "female"; type Theme = "dark" | "light";
export default function LoginPage() {
  const [audience, setAudience] = useState<Audience>("male"); const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => { const saved = window.localStorage.getItem("parfumico-theme") as Theme | null; if (saved === "light" || saved === "dark") setTheme(saved); }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; window.localStorage.setItem("parfumico-theme", theme); }, [theme]);
  useEffect(() => { document.documentElement.dataset.audience = audience; }, [audience]);
  const isFemale = audience === "female";
  return <main className={`login-shell ${isFemale ? "audience-female" : "audience-male"}`}>
    <img className="audience-background" src={isFemale ? "/images/female-background.png" : "/images/male-background.png"} alt="" aria-hidden="true" />
    <header className="login-header"><div className="brand-mark"><img src={isFemale ? "/images/parfumico-emblem.png" : "/images/parfumico-emblem-male.png"} alt="" /><span>PARFUMICO</span></div><div className="header-controls"><div className="audience-switch" role="group" aria-label="Choose your fragrance profile"><button className={!isFemale ? "active" : ""} onClick={() => setAudience("male")} type="button">For him</button><button className={isFemale ? "active" : ""} onClick={() => setAudience("female")} type="button">For her</button></div><button className="theme-toggle" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}><span>{theme === "dark" ? "☼" : "☾"}</span> {theme === "dark" ? "Light mode" : "Dark mode"}</button></div></header>
    <section className="login-brand" aria-label="Parfumico introduction">
      <div className="hero-copy"><p className="kicker">{isFemale ? "A softer archive of beautiful things" : "A private archive of beautiful things"}</p><h1>{isFemale ? <>A little <em>luxury,</em><br />every day.</> : <>Your scent,<br /><em>your story.</em></>}</h1><p>{isFemale ? "A considered space for the fragrances that become part of your ritual, your mood, and your story." : "A considered space for the fragrances you own, the ones you love, and the next bottle you are dreaming about."}</p></div>
      <div className="scent-card"><div className="bottle"><span className="bottle-cap" /><span className="bottle-label">PARFUMICO<br /><small>{isFemale ? "NO. 02" : "NO. 01"}</small></span></div><div><p className="scent-name">{isFemale ? "The feminine edit" : "The collection"}</p><p className="scent-note">{isFemale ? "Rose · Vanilla · Sandalwood" : "Bergamot · Iris · Cedarwood"}</p></div></div>
    </section>
    <section className="login-card" aria-labelledby="login-title"><p className="card-kicker">{isFemale ? "HER COLLECTION" : "HIS COLLECTION"}</p><h2 id="login-title">Welcome back</h2><p>Sign in to continue to your collection.</p><form><div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" /></div><div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" placeholder="Enter your password" autoComplete="current-password" /></div><div className="login-meta"><label className="remember"><input type="checkbox" /> Remember me</label><a className="text-link" href="#forgot">Forgot password?</a></div><button className="submit" type="submit">Sign in <span aria-hidden="true">→</span></button></form><p className="signup">New to Parfumico? <a href="#create-account">Create an account</a></p></section>
  </main>;
}
