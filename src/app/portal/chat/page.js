'use client';
import { useState, useRef, useEffect } from 'react';

const INITIAL_MESSAGES = [
  { role: 'user', content: 'I want to update my site to feel a bit more professional. And please add my new GitHub project, "Tare".' },
  { role: 'agent', content: 'Got it! I\'ve fetched the "Tare" repo details. It looks like an AI budgeting tool. I\'ve drafted a new project card for it and tweaked your theme slightly to give it a more refined, professional look. \n\nTake a look at the preview on the right. If it looks good, I can deploy the changes.' }
];

export default function PortalChat() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endOfMessagesRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsTyping(true);

    // Simulate Agent Thinking & Replying
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        role: 'agent', 
        content: `I've started working on your request: "${userMsg}". \n\nGive me just a second to gather the data and generate a preview for you.`
      }]);
    }, 1500);
  };

  const handleSuggestion = (text) => {
    setInput(text);
  };

  return (
    <div className="fade-up vis" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <header className="portal-header" style={{ marginBottom: '20px' }}>
        <h1 className="portal-header__title">Agent Chat</h1>
        <p className="portal-header__desc">Talk to your agent to update your portfolio, generate drafts, or tweak the layout.</p>
      </header>

      <div style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
        
        {/* Chat History Area */}
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {messages.map((msg, i) => (
            <div 
              key={i} 
              className={`chat-bubble chat-bubble--${msg.role} vis`} 
              style={{ animation: 'none', opacity: 1, transform: 'none', whiteSpace: 'pre-wrap' }}
            >
              {msg.content}
            </div>
          ))}

          {isTyping && (
            <div className="chat-bubble chat-bubble--agent vis" style={{ animation: 'none', opacity: 1, transform: 'none', display: 'flex', gap: '4px', alignItems: 'center', width: 'fit-content' }}>
              <span className="chat-mock__dot" style={{ width: '6px', height: '6px', background: 'var(--text-3)' }} />
              <span className="chat-mock__dot" style={{ width: '6px', height: '6px', background: 'var(--text-3)' }} />
              <span className="chat-mock__dot" style={{ width: '6px', height: '6px', background: 'var(--text-3)' }} />
            </div>
          )}

          <div ref={endOfMessagesRef} />
        </div>

        {/* Input Area */}
        <div style={{ padding: '16px', borderTop: '1px solid var(--border)', background: 'var(--surface-2)' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px' }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your agent to make changes..." 
              style={{ 
                flex: 1, padding: '12px 16px', borderRadius: 'var(--r-full)', 
                border: '1px solid var(--border)', outline: 'none', fontSize: '14px',
                color: 'var(--text)', background: 'var(--surface)'
              }} 
            />
            <button type="submit" className="btn btn--blue" style={{ borderRadius: 'var(--r-full)', padding: '0 20px' }}>
              Send
            </button>
          </form>
          <div style={{ display: 'flex', gap: '8px', marginTop: '12px', paddingLeft: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-3)', fontWeight: 600 }}>SUGGESTIONS:</span>
            <button onClick={() => handleSuggestion('Rewrite my bio to focus on full-stack development')} style={{ fontSize: '11px', color: 'var(--text-2)', background: 'var(--surface)', padding: '4px 10px', borderRadius: 'var(--r-sm)', border: '1px solid var(--border)', cursor: 'pointer' }}>Rewrite my bio</button>
            <button onClick={() => handleSuggestion('Check GitHub for new repositories')} style={{ fontSize: '11px', color: 'var(--text-2)', background: 'var(--surface)', padding: '4px 10px', borderRadius: 'var(--r-sm)', border: '1px solid var(--border)', cursor: 'pointer' }}>Refresh GitHub data</button>
          </div>
        </div>

      </div>
    </div>
  );
}
