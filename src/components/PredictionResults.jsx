import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Award, TrendingUp, Users, Compass, ArrowRight, ShieldCheck, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { CATEGORIES, STREAMS } from '../data/pmsssData';

export default function PredictionResults({ rankData, collegeSummary, onGoToColleges, onGoToChoices }) {
  useEffect(() => {
    if (rankData && rankData.percentage >= 90) {
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {
        // Fallback gracefully if canvas-confetti environment issue
      }
    }
  }, [rankData]);

  if (!rankData) return null;

  const categoryObj = CATEGORIES.find((c) => c.id === rankData.category) || CATEGORIES[0];
  const streamObj = STREAMS.find((s) => s.id === rankData.stream) || STREAMS[0];

  return (
    <div className="card glass-panel animate-fade-in" style={{ padding: '2rem', marginTop: '2rem', borderColor: 'var(--primary)' }}>
      {/* Header Banner */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '1.25rem',
        marginBottom: '1.75rem',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-success">PMSSS 2026 Prediction Active</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Stream: <strong>{streamObj.name}</strong>
            </span>
          </div>
          <h2 style={{ fontSize: '1.6rem', margin: 0 }}>
            Estimated PMSSS Merit Rank Report
          </h2>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={onGoToColleges} className="btn btn-primary btn-sm">
            <span>View Allotment Probabilities</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.25rem',
        marginBottom: '2rem',
      }}>
        {/* Overall Rank Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)',
          border: '1.5px solid var(--primary)',
          borderRadius: 'var(--radius-md)',
          padding: '1.5rem',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--primary)', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Overall Merit Rank</span>
            <Award size={22} />
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'Outfit', color: 'var(--text-main)', lineHeight: '1' }}>
            #{rankData.overallRank.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Out of ~{rankData.totalApplicants.toLocaleString()} total applicants
          </div>
        </div>

        {/* Category Rank Card */}
        <div style={{
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '1.5rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Category Merit Rank</span>
            <Users size={22} />
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'Outfit', color: 'var(--text-main)', lineHeight: '1' }}>
            #{rankData.categoryRank.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Category: <strong>{categoryObj.name}</strong> ({categoryObj.quota})
          </div>
        </div>

        {/* Percentile Card */}
        <div style={{
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '1.5rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--success-color)', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>PMSSS Percentile</span>
            <TrendingUp size={22} />
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'Outfit', color: 'var(--text-main)', lineHeight: '1' }}>
            {rankData.percentile}%
          </div>
          {/* Progress bar visual */}
          <div style={{ background: 'var(--border-color)', height: '6px', borderRadius: '3px', marginTop: '0.75rem', overflow: 'hidden' }}>
            <div style={{ background: 'var(--accent-gradient)', height: '100%', width: `${rankData.percentile}%`, borderRadius: '3px' }} />
          </div>
        </div>
      </div>

      {/* Tier Badge & Summary bar */}
      <div style={{
        background: 'var(--bg-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: '1.25rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{ background: rankData.tierColor, width: '12px', height: '12px', borderRadius: '50%' }} />
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Academic Standing Tier</div>
            <div style={{ fontSize: '1.1rem', fontWeight: '700', color: rankData.tierColor }}>
              {rankData.tierBadge}
            </div>
          </div>
        </div>

        {/* College Chance Summary Quick Chips */}
        {collegeSummary && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div className="badge badge-success" style={{ padding: '0.4rem 0.85rem', fontSize: '0.82rem' }}>
              <CheckCircle size={14} /> {collegeSummary.highCount} High Chance Colleges
            </div>
            <div className="badge badge-warning" style={{ padding: '0.4rem 0.85rem', fontSize: '0.82rem' }}>
              <Info size={14} /> {collegeSummary.mediumCount} Target Choices
            </div>
            <div className="badge badge-danger" style={{ padding: '0.4rem 0.85rem', fontSize: '0.82rem' }}>
              <AlertCircle size={14} /> {collegeSummary.lowCount} Reach Choices
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
