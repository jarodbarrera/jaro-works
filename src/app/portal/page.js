'use client';
import { useState } from 'react';

export default function PortalOverview() {
  const [showInsight, setShowInsight] = useState(true);
  const [insightStatus, setInsightStatus] = useState(null); // 'reviewing' or 'ignored'

  const handleIgnore = () => {
    setInsightStatus('ignored');
    setTimeout(() => setShowInsight(false), 300);
  };

  const handleReview = () => {
    setInsightStatus('reviewing');
    // In a real app, this would route to a draft view or open a modal
    setTimeout(() => {
      alert("Opening draft preview...");
      setShowInsight(false);
    }, 400);
  };

  return (
    <div className="fade-up vis">
      <header className="portal-header">
        <h1 className="portal-header__title">Overview</h1>
        <p className="portal-header__desc">Welcome back, Jarod. Here's what your agent has been up to.</p>
      </header>

      {/* Agent Insight Panel */}
      {showInsight && (
        <div className="agent-insight" style={{ 
          transition: 'all 0.3s ease', 
          opacity: insightStatus ? 0 : 1, 
          transform: insightStatus ? 'translateY(-10px)' : 'none',
          marginBottom: insightStatus ? '0' : '24px',
          maxHeight: insightStatus ? '0' : '500px',
          overflow: 'hidden',
          padding: insightStatus ? '0 24px' : '24px'
        }}>
          <div className="agent-insight__icon">✨</div>
          <div className="agent-insight__content">
            <h2 className="agent-insight__title">New GitHub Activity Detected</h2>
            <p className="agent-insight__desc">
              I noticed you recently pushed a repository named <strong>"crossroads-dashboard"</strong> with multiple React components. 
              Should I draft a new project card and add it to your portfolio?
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleReview} className="btn btn--blue btn--sm">Review Draft</button>
              <button onClick={handleIgnore} className="btn btn--outline btn--sm">Ignore for now</button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Dashboard Stats */}
      <div className="dashboard-grid">
        <div className="widget">
          <div className="widget__title">Profile Views (7d)</div>
          <div className="widget__value">1,248</div>
          <div className="widget__trend">+14% from last week</div>
        </div>
        <div className="widget">
          <div className="widget__title">Active Projects</div>
          <div className="widget__value">8</div>
          <div className="widget__trend">Last updated 2 days ago</div>
        </div>
        <div className="widget">
          <div className="widget__title">Live Status</div>
          <div className="widget__value" style={{ color: 'var(--g400)' }}>Healthy</div>
          <div className="widget__trend">Deployed via local agent</div>
        </div>
      </div>
      
      {/* Recent Activity Feed Placeholder */}
      <div className="widget">
        <h3 className="widget__title" style={{ fontSize: '15px', color: 'var(--text)', marginBottom: '16px' }}>Recent Agent Activity</h3>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <li style={{ fontSize: '13.5px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
            <strong>Today, 10:45 AM</strong> — Reordered "Fintech App" to top of portfolio based on recent LinkedIn update.
          </li>
          <li style={{ fontSize: '13.5px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
            <strong>Yesterday, 4:20 PM</strong> — Successfully deployed new build to <em>jarod.jaro.works</em>.
          </li>
          <li style={{ fontSize: '13.5px' }}>
            <strong>Oct 12, 9:15 AM</strong> — Drafted updated bio to include "AI Engineering".
          </li>
        </ul>
      </div>
    </div>
  );
}
