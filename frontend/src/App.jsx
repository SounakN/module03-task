import { useState } from 'react';

function Icon({ name, className = '' }) {
  const icons = {
    spark: <><path d="M12 2.5 13.9 8l5.6 2-5.6 2L12 17.5 10 12l-5.5-2L10 8 12 2.5Z" /><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    external: <><path d="M13 5h6v6" /><path d="M19 5 10 14" /><path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" /></>,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><path d="M12 14v3" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

function ActionCard({ number, title, description, icon, href, linkText }) {
  return (
    <article className="action-card">
      <div className="card-top">
        <span className={`action-icon ${icon}`}><Icon name={icon} /></span>
        <span className="card-number">{number}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      {href ? (
        <a className="card-link" href={href}>{linkText}<Icon name="arrow" /></a>
      ) : (
        <span className="card-prompt">Enter your site to continue <Icon name="arrow" /></span>
      )}
    </article>
  );
}

export default function App() {
  const [siteUrl, setSiteUrl] = useState('');
  const [links, setLinks] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLinks(null);
    setLoading(true);

    try {
      const response = await fetch('/api/jira/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ siteUrl: siteUrl.trim() }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not prepare your Jira links.');
      if (typeof data.createUrl !== 'string' || typeof data.trackUrl !== 'string') {
        throw new Error('The server returned an invalid response.');
      }
      setLinks(data);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not reach the server.');
    } finally {
      setLoading(false);
    }
  }

  function handleSiteChange(event) {
    setSiteUrl(event.target.value);
    setLinks(null);
    setError('');
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><Icon name="spark" /></span><span>issue<span className="brand-accent">link</span><small>YOUR WORKSPACE</small></span></div>
        <div className="sidebar-label">WORKSPACE</div>
        <div className="nav-active"><Icon name="grid" /> Overview <span className="nav-dot" /></div>
        <div className="sidebar-bottom">
          <div className="sidebar-note-icon"><Icon name="lock" /></div>
          <strong>Simple by design.</strong>
          <p>Issues and permissions stay right where they belong: in Jira.</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar"><span>WORKSPACE <span className="breadcrumb">/</span> <b>OVERVIEW</b></span><span className="topbar-right"><span className="status-dot" /> JIRA CLOUD LAUNCHER</span></header>
        <div className="content">
          <div className="eyebrow"><span className="eyebrow-line" /> A LITTLE LESS BUSYWORK</div>
          <div className="hero">
            <div>
              <h1>Make room for<br /><em>good work.</em></h1>
              <p>Your shortcut to creating and tracking Jira issues. All the important stuff, right where you need it.</p>
            </div>
            <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-tile tile-back"><span /><span /><span /></div><div className="art-tile tile-front"><div className="art-check"><Icon name="check" /></div><div className="art-line" /><div className="art-line short" /></div><span className="art-star"><Icon name="spark" /></span></div>
          </div>

          <section className="connect-panel" aria-labelledby="connect-heading">
            <div className="connect-heading"><div><div className="section-kicker">FIRST THINGS FIRST</div><h2 id="connect-heading">Your Jira site<span className="heading-period">.</span></h2><p>Enter your Jira Cloud URL to get started.</p></div><span className="section-icon"><Icon name="globe" /></span></div>
            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor="site-url">Jira Cloud URL</label>
              <div className="input-row"><div className="input-wrap"><Icon name="globe" /><input id="site-url" type="url" value={siteUrl} onChange={handleSiteChange} placeholder="https://your-team.atlassian.net" aria-describedby={error ? 'site-help site-error' : 'site-help'} aria-invalid={Boolean(error)} autoComplete="url" disabled={loading} required /></div><button type="submit" disabled={loading}>{loading ? 'Preparing...' : 'Continue'} <Icon name="arrow" /></button></div>
              <p id="site-help" className="input-help">For example, https://your-team.atlassian.net</p>
              {error && <p id="site-error" className="error-message" role="alert">{error}</p>}
              {links && <p className="success-message" role="status"><Icon name="check" /> Your links are ready. Choose where to go below.</p>}
            </form>
          </section>

          <section className="actions-section" aria-labelledby="actions-heading">
            <div className="section-title"><div><div className="section-kicker">PICK UP WHERE YOU LEFT OFF</div><h2 id="actions-heading">What would you like to do?</h2></div><span>YOUR JIRA SHORTCUTS <Icon name="arrow" /></span></div>
            <div className="card-grid">
              <ActionCard number="01" title="Create an issue" description="Turn your next idea, task, or bug into an issue in Jira." icon="plus" href={links?.createUrl} linkText="Create in Jira" />
              <ActionCard number="02" title="Track your issues" description="Find your work and follow its progress in Jira." icon="search" href={links?.trackUrl} linkText="View issues in Jira" />
            </div>
          </section>
          <footer><span><Icon name="lock" /> Your Jira credentials stay with Atlassian.</span><span>MADE FOR MORE FOCUS <span className="footer-star">*</span></span></footer>
        </div>
      </main>
    </div>
  );
}
