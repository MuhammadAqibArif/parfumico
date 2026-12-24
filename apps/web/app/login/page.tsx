export default function LoginPage() {
  return (
    <main className="login-shell">
      <section className="login-brand" aria-label="Parfumico introduction">
        <div className="brand-mark"><img src="/images/parfumico-emblem.png" alt="" /> <span>PARFUMICO</span></div>
        <div className="hero-copy"><p className="kicker">A private archive of beautiful things</p><h1>Your scent,<br /><em>your story.</em></h1><p>A considered space for the fragrances you own, the ones you love, and the next bottle you are dreaming about.</p></div>
        <div className="scent-card"><div className="bottle"><span className="bottle-cap" /><span className="bottle-label">PARFUMICO<br /><small>NO. 01</small></span></div><div><p className="scent-name">The collection</p><p className="scent-note">Bergamot · Iris · Cedarwood</p></div></div>
      </section>
      <section className="login-card" aria-labelledby="login-title">
        <h2 id="login-title">Welcome back</h2>
        <p>Sign in to continue to your collection.</p>
        <form>
          <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" /></div>
          <div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" placeholder="Enter your password" autoComplete="current-password" /></div>
          <div className="login-meta"><label className="remember"><input type="checkbox" /> Remember me</label><a className="text-link" href="#forgot">Forgot password?</a></div>
          <button className="submit" type="submit">Sign in</button>
        </form>
        <p className="signup">New to Parfumico? <a href="#create-account">Create an account</a></p>
      </section>
    </main>
  );
}
