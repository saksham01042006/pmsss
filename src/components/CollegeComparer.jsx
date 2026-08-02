import React from 'react';
import { X, Scale, Star, MapPin, Check, Plus, ShieldCheck, ExternalLink } from 'lucide-react';

export default function CollegeComparer({ compareList, onClose, onRemoveFromCompare, onAddChoice, userChoices, category }) {
  if (!compareList || compareList.length === 0) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content animate-fade-in" onClick={(e) => e.stopPropagation()} style={{ padding: '2rem' }}>
        
        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ background: 'var(--primary-light)', padding: '0.5rem', borderRadius: '8px', color: 'var(--primary)' }}>
              <Scale size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.4rem', margin: 0 }}>
                Side-by-Side College Comparison ({compareList.length}/3)
              </h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: 0 }}>
                Comparing cutoffs, NIRF rankings, and features for selected PMSSS colleges
              </p>
            </div>
          </div>

          <button onClick={onClose} className="btn btn-secondary btn-sm" style={{ borderRadius: '50%', padding: '0.4rem', width: '32px', height: '32px' }}>
            <X size={18} />
          </button>
        </div>

        {/* Comparison Grid Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
            <thead>
              <tr>
                <th style={{ padding: '1rem 0.5rem', width: '160px', textTransform: 'uppercase', fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'left' }}>
                  Attribute
                </th>
                {compareList.map((col) => (
                  <th key={col.id} style={{ padding: '1rem 0.5rem', width: `${84 / compareList.length}%`, textAlign: 'center', position: 'relative' }}>
                    <button
                      onClick={() => onRemoveFromCompare(col.id)}
                      style={{
                        position: 'absolute',
                        top: '4px',
                        right: '4px',
                        border: 'none',
                        background: 'transparent',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                      }}
                      title="Remove from comparison"
                    >
                      <X size={14} />
                    </button>
                    <div style={{ fontSize: '1.05rem', fontWeight: '800', fontFamily: 'Outfit', color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                      {col.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '500' }}>
                      {col.location}, {col.state}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Row 1: Admission Chance & Match */}
              <tr style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-subtle)' }}>
                <td style={{ padding: '0.85rem 0.5rem', fontWeight: '700' }}>Admission Chance</td>
                {compareList.map((col) => (
                  <td key={col.id} style={{ padding: '0.85rem 0.5rem', textAlign: 'center' }}>
                    <span className="badge" style={{ background: col.chanceBg, color: col.chanceColor }}>
                      {col.chanceLabel} ({col.matchScore}%)
                    </span>
                  </td>
                ))}
              </tr>

              {/* Row 2: Category Cutoff */}
              <tr style={{ borderTop: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.85rem 0.5rem', fontWeight: '700' }}>Category Cutoff ({category})</td>
                {compareList.map((col) => (
                  <td key={col.id} style={{ padding: '0.85rem 0.5rem', textAlign: 'center', fontWeight: '700' }}>
                    {col.cutoffForCategory}% (~#{col.cutoffRankForCategory})
                  </td>
                ))}
              </tr>

              {/* Row 3: NIRF Ranking */}
              <tr style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-subtle)' }}>
                <td style={{ padding: '0.85rem 0.5rem', fontWeight: '700' }}>NIRF Ranking</td>
                {compareList.map((col) => (
                  <td key={col.id} style={{ padding: '0.85rem 0.5rem', textAlign: 'center', fontWeight: '700', color: 'var(--primary)' }}>
                    #{col.nirfRank || 'N/A'}
                  </td>
                ))}
              </tr>

              {/* Row 4: College Type */}
              <tr style={{ borderTop: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.85rem 0.5rem', fontWeight: '700' }}>Institute Type</td>
                {compareList.map((col) => (
                  <td key={col.id} style={{ padding: '0.85rem 0.5rem', textAlign: 'center' }}>
                    {col.type}
                  </td>
                ))}
              </tr>

              {/* Row 5: Hostel Availability */}
              <tr style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-subtle)' }}>
                <td style={{ padding: '0.85rem 0.5rem', fontWeight: '700' }}>Hostel Facilities</td>
                {compareList.map((col) => (
                  <td key={col.id} style={{ padding: '0.85rem 0.5rem', textAlign: 'center', color: 'var(--success-color)', fontWeight: '600' }}>
                    Available
                  </td>
                ))}
              </tr>

              {/* Row 6: Key Highlight */}
              <tr style={{ borderTop: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.85rem 0.5rem', fontWeight: '700' }}>Key Highlight</td>
                {compareList.map((col) => (
                  <td key={col.id} style={{ padding: '0.85rem 0.5rem', textAlign: 'center', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {col.highlights ? col.highlights[0] : 'N/A'}
                  </td>
                ))}
              </tr>

              {/* Row 7: Actions */}
              <tr style={{ borderTop: '2px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 0.5rem' }}>Action</td>
                {compareList.map((col) => {
                  const isAdded = userChoices.some((ch) => ch.id === col.id);
                  return (
                    <td key={col.id} style={{ padding: '1rem 0.5rem', textAlign: 'center' }}>
                      <button
                        onClick={() => onAddChoice(col)}
                        disabled={isAdded}
                        className={`btn ${isAdded ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                        style={{ width: '100%' }}
                      >
                        {isAdded ? (
                          <>
                            <Check size={14} /> Added
                          </>
                        ) : (
                          <>
                            <Plus size={14} /> Add Choice
                          </>
                        )}
                      </button>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
