'use client';

import { useState, useEffect, useRef } from 'react';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll('.fade-up');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); } }),
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function Page() {
  const wrap = useReveal();
  return (
    <div ref={wrap}>
      <PillNav />
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}

/* ── Logo SVG (abstract mark — not avatar) ── */
function LogoMark() {
  return (
    <svg width="24" height="24" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Two overlapping rounded shapes */}
      <rect x="4" y="8" width="22" height="22" rx="7" fill="#4f7df5" />
      <rect x="14" y="4" width="22" height="22" rx="7" fill="#f97316" opacity=".85" />
      <text x="24" y="22" textAnchor="middle" fontFamily="Outfit, Inter, sans-serif" fontWeight="800" fontSize="16" fill="#fff">j</text>
    </svg>
  );
}

/* ── Liquid Glass Pill Nav ─────────────────── */
function PillNav() {
  return (
    <nav className="pill-nav">
      <div className="pill-nav__bg" />
      <div className="pill-nav__logo">
        <LogoMark />
        <span className="pill-nav__logo-text">jaro<span className="pill-nav__logo-dot">.</span>works</span>
      </div>
      <div className="pill-nav__sep" />
      <div className="pill-nav__links">
        <a className="pill-nav__link" href="#features">Features</a>
        <a className="pill-nav__link" href="#how-it-works">How It Works</a>
        <a className="pill-nav__link" href="#pricing">Pricing</a>
      </div>
      <a className="pill-nav__cta" href="#waitlist">Early Access</a>
    </nav>
  );
}

/* ── Floating Shapes (edges only — never behind text) ── */
function Floaters() {
  return (
    <div className="floaters" aria-hidden="true">
      <div className="floater floater--1" />
      <div className="floater floater--2" />
      <div className="floater floater--3" />
      <div className="floater floater--4" />
      <div className="floater floater--5" />
      <div className="floater floater--6" />
      <div className="floater floater--7" />
      <div className="floater floater--8" />
    </div>
  );
}

/* ── Hero ─────────────────────────────────── */
function Hero() {
  return (
    <section className="hero">
      <Floaters />
      <div className="container">
        <div className="hero__grid">
          <div>
            <span className="hero__badge">
              <span className="hero__badge-dot" />AI Portfolio Agent
            </span>
            <h1 className="hero__title">
              The portfolio<br />
              <span className="hero__title-accent">that maintains itself.</span>
            </h1>
            <p className="hero__subtitle">
              Stop rebuilding your website from scratch. jaro.works gives you a dedicated AI agent that designs, updates, and evolves your professional presence — so you can focus on doing great work.
            </p>
            <div className="hero__actions">
              <a className="btn btn--blue btn--md" href="#waitlist">Join the Waitlist</a>
              <a className="btn btn--outline btn--md" href="#how-it-works">See How It Works</a>
            </div>
          </div>
          <div className="hero__visual">
            <ChatMock />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Chat Mock ────────────────────────────── */
function ChatMock() {
  return (
    <div className="chat-mock">
      <div className="chat-mock__bar">
        <span className="chat-mock__dot" /><span className="chat-mock__dot" /><span className="chat-mock__dot" />
        <span className="chat-mock__url">you.jaro.works</span>
      </div>
      <div className="chat-mock__body">
        <div className="chat-bubble chat-bubble--user">I just shipped a new project — an AI budgeting tool called Tare.</div>
        <div className="chat-bubble chat-bubble--agent">Awesome. I pulled the details from your GitHub repo. I've drafted a project card with a description and tech tags. Shall I feature it at the top?</div>
        <div className="chat-bubble chat-bubble--user">Yes, and update my intro to mention fintech experience.</div>
        <div className="chat-bubble chat-bubble--agent">Done. Your site is live with the new card and updated intro. Meta tags and social cards are refreshed too. ✓</div>
      </div>
    </div>
  );
}

/* ── Features ─────────────────────────────── */
const FEATS = [
  { icon: '✦', color: 'blue', title: 'Conversational Editing', desc: 'Just talk to your agent. It writes copy, structures layouts, and handles design tweaks. No clunky visual editors required.' },
  { icon: '🔄', color: 'orange', title: 'Continuous Sync', desc: 'Your agent monitors your GitHub and career updates. When you ship new work, it automatically proposes portfolio updates.' },
  { icon: '🎯', color: 'teal', title: 'Dynamic Positioning', desc: 'Pivoting your career? Tell your agent your new goals, and it will rewrite your narrative and reorder projects to match.' },
  { icon: '🌐', color: 'violet', title: 'Instant Infrastructure', desc: 'Publish with a single click. We handle the custom domains, SSL certificates, global CDN, and automatic social cards.' },
  { icon: '🔐', color: 'orange', title: 'Total Data Privacy', desc: 'Run your agent locally using your own AI provider keys. Your data stays on your machine, entirely under your control.' },
  { icon: '🔌', color: 'blue', title: 'Extensible API', desc: 'Connect to any external service. Extend your agent\'s capabilities with custom webhooks, scripts, and integrations.' },
];

function Features() {
  return (
    <section className="section section--white" id="features">
      <div className="container">
        <div className="section__header--center fade-up">
          <p className="section__eyebrow">Capabilities</p>
          <h2 className="section__title">A portfolio that <span style={{ color: 'var(--blue)' }}>works for you</span></h2>
          <p className="section__subtitle">Your agent handles the tedious parts of maintaining a website — so your portfolio reflects your current work, not last year's.</p>
        </div>
        <div className="feature-grid">
          {FEATS.map((f, i) => (
            <div key={i} className={`fcard fade-up fd${(i % 3) + 1}`}>
              <div className={`fcard__icon fcard__icon--${f.color}`}>{f.icon}</div>
              <h3 className="fcard__title">{f.title}</h3>
              <p className="fcard__desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── How It Works ─────────────────────────── */
const STEPS = [
  { title: 'Brief your agent', desc: 'Share your background, key projects, and career goals. Your agent drafts a complete portfolio tailored to you.' },
  { title: 'Review and deploy', desc: 'Preview the generated site, request any adjustments via chat, and publish with one click.' },
  { title: 'Ship and sync', desc: 'Whenever you build something new, just drop a link. Your agent drafts the update and waits for your approval.' },
  { title: 'Scale on your terms', desc: 'Start with our managed hosting, or eject to a local environment with your own AI keys whenever you\'re ready.' },
];

function HowItWorks() {
  return (
    <section className="section section--silver" id="how-it-works">
      <div className="container">
        <div className="section__header--center fade-up">
          <p className="section__eyebrow">Workflow</p>
          <h2 className="section__title">Four steps to a <span style={{ color: 'var(--blue)' }}>living portfolio</span></h2>
        </div>
        <div className="steps-grid">
          {STEPS.map((s, i) => (
            <div key={i} className={`scard fade-up fd${i + 1}`}>
              <div className={`scard__num ${i % 2 === 0 ? 'scard__num--blue' : 'scard__num--orange'}`}>{i + 1}</div>
              <h3 className="scard__title">{s.title}</h3>
              <p className="scard__desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Pricing ──────────────────────────────── */
const HIRE = ['Dedicated AI portfolio agent', 'Hosted at yourname.jaro.works', 'Custom domain support', 'Continuous GitHub sync', 'Automated SEO & social cards', 'Unlimited site updates'];
const EMP = ['Everything in the Hire plan', 'Runs locally on your machine', 'Use your own LLM provider keys', 'Complete data privacy', 'No recurring monthly fees', 'Export to static HTML/React'];

function Pricing() {
  return (
    <section className="section section--white" id="pricing">
      <div className="container">
        <div className="section__header--center fade-up">
          <p className="section__eyebrow">Plans</p>
          <h2 className="section__title"><span style={{ color: 'var(--blue)' }}>Hire</span> or <span style={{ color: 'var(--orange)' }}>Employ</span></h2>
          <p className="section__subtitle">Two ways to collaborate with your agent. Start with our hosted platform, or run it locally.</p>
        </div>
        <div className="pricing-grid fade-up">
          <div className="pcard pcard--hire">
            <p className="pcard__label pcard__label--blue">Hire</p>
            <p className="pcard__price">$5<span className="pcard__price-unit">/mo</span></p>
            <p className="pcard__period">Hosted · we handle everything</p>
            <ul className="pcard__features">{HIRE.map((f, i) => <li key={i} className="pcard__feat"><span className="pcard__check pcard__check--blue">✓</span>{f}</li>)}</ul>
            <a className="btn btn--blue btn--md" href="#waitlist" style={{ width: '100%', justifyContent: 'center' }}>Join Waitlist</a>
          </div>
          <div className="pcard pcard--employ">
            <p className="pcard__label pcard__label--orange">Employ</p>
            <p className="pcard__price">$49<span className="pcard__price-unit"> once</span></p>
            <p className="pcard__period">Local · bring your own AI keys</p>
            <ul className="pcard__features">{EMP.map((f, i) => <li key={i} className="pcard__feat"><span className="pcard__check pcard__check--orange">✓</span>{f}</li>)}</ul>
            <a className="btn btn--orange btn--md" href="#waitlist" style={{ width: '100%', justifyContent: 'center' }}>Join Waitlist</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── CTA ──────────────────────────────────── */
function CTA() {
  const [msg, setMsg] = useState('');
  function onSubmit(e) {
    e.preventDefault();
    const email = e.target.email.value.trim();
    if (!email || !email.includes('@')) { setMsg('Please enter a valid email.'); return; }
    setMsg(`Thanks! We'll reach out to ${email} when early access opens.`);
    e.target.reset();
  }
  return (
    <section className="cta" id="waitlist">
      <div className="container">
        <div className="cta__box fade-up">
          <h2 className="cta__title">Ready to put your portfolio to work?</h2>
          <p className="cta__subtitle">Join the waitlist to get early access and start building your living professional presence.</p>
          <form className="cta__form" onSubmit={onSubmit}>
            <input className="cta__input" type="email" name="email" placeholder="you@email.com" autoComplete="email" />
            <button className="cta__join" type="submit">Join</button>
          </form>
          {msg && <p className="cta__msg">{msg}</p>}
          <div className="cta__shape cta__shape--1" />
          <div className="cta__shape cta__shape--2" />
          <div className="cta__shape cta__shape--3" />
        </div>
      </div>
    </section>
  );
}

/* ── Footer ───────────────────────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">© {new Date().getFullYear()} jaro.works · A Crossroads product</p>
        <div className="footer__links">
          <a className="footer__link" href="mailto:hello@jaro.works">Contact</a>
        </div>
      </div>
    </footer>
  );
}
