import React from 'react';
import { Award, Sun, Moon, ExternalLink, Sparkles, BookOpen, Compass, Calculator, ListOrdered, BarChart2 } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, theme, toggleTheme }) {
  const navItems = [
    { id: 'predictor', label: 'Rank Predictor', icon: Sparkles },
    { id: 'colleges', label: 'College Predictor', icon: Compass },
    { id: 'choices', label: 'Choice Builder', icon: ListOrdered },
    { id: 'scholarship', label: 'Scholarship', icon: Calculator },
    { id: 'guide', label: 'Counseling & Nodal', icon: BookOpen },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  ];

  return (
    <header className="glass-panel sticky-header" style={{ position: 'sticky', top: 0, zIndex: 100, borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.9rem 1.5rem' }}>
        
        {/* Brand logo & tagline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }} onClick={() => setActiveTab('predictor')}>
          <div style={{
            background: 'var(--accent-gradient)',
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-glow)',
            color: '#fff'
          }}>
            <Award size={24} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: '800', fontFamily: 'Outfit', letterSpacing: '-0.02em' }}>
                PMSSS <span className="gradient-text">Rank Predictor</span>
              </span>
              <span className="badge badge-primary" style={{ fontSize: '0.68rem', padding: '0.15rem 0.5rem' }}>AICTE 2026</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0, fontWeight: 500 }}>
              J&K & Ladakh Special Scholarship Counseling Assistant
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`nav-link-btn ${isActive ? 'active' : ''}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.55rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: isActive ? 'var(--primary-light)' : 'transparent',
                  color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                  fontFamily: 'Outfit',
                  fontWeight: isActive ? '700' : '600',
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={16} color={isActive ? 'var(--primary)' : 'currentColor'} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Actions (Theme Switcher & Portal link) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="btn btn-secondary btn-sm"
            style={{ borderRadius: 'var(--radius-full)', padding: '0.5rem', width: '38px', height: '38px' }}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#6366f1" />}
          </button>

          <a
            href="https://www.aicte-india.org/PMSSS2026"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm hide-mobile"
            style={{ textDecoration: 'none' }}
          >
            <span>Official Portal</span>
            <ExternalLink size={14} />
          </a>
        </div>

      </div>
    </header>
  );
}
