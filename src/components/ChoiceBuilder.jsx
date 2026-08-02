import React from 'react';
import { ListOrdered, ArrowUp, ArrowDown, Trash2, Download, Printer, AlertTriangle, Sparkles, CheckCircle2, Plus } from 'lucide-react';

export default function ChoiceBuilder({ userChoices, setUserChoices, onAddPresetChoices, onGoToPredictor }) {
  
  const handleMoveUp = (index) => {
    if (index === 0) return;
    const newChoices = [...userChoices];
    const temp = newChoices[index];
    newChoices[index] = newChoices[index - 1];
    newChoices[index - 1] = temp;
    setUserChoices(newChoices);
  };

  const handleMoveDown = (index) => {
    if (index === userChoices.length - 1) return;
    const newChoices = [...userChoices];
    const temp = newChoices[index];
    newChoices[index] = newChoices[index + 1];
    newChoices[index + 1] = temp;
    setUserChoices(newChoices);
  };

  const handleRemove = (id) => {
    setUserChoices(userChoices.filter((c) => c.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear your PMSSS choice preference list?')) {
      setUserChoices([]);
    }
  };

  // Strategy Analysis
  const highCount = userChoices.filter((c) => c.chanceCategory === 'High').length;
  const mediumCount = userChoices.filter((c) => c.chanceCategory === 'Medium').length;
  const lowCount = userChoices.filter((c) => c.chanceCategory === 'Low').length;

  const isBalanced = userChoices.length >= 3 && highCount >= 1 && (mediumCount >= 1 || lowCount >= 1);

  const handleDownloadCSV = () => {
    if (userChoices.length === 0) return;
    let csvContent = 'data:text/csv;charset=utf-8,Priority,College Name,Location,NIRF Rank,Chance Category\n';
    userChoices.forEach((item, idx) => {
      csvContent += `${idx + 1},"${item.name}","${item.location}, ${item.state}",${item.nirfRank || 'N/A'},"${item.chanceCategory}"\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'PMSSS_2026_Choice_Filling_Preference.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="animate-fade-in" style={{ padding: '1rem 0' }}>
      <div className="card glass-panel" style={{ padding: '2rem' }}>
        
        {/* Header Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span className="badge badge-primary">PMSSS Round 1 Counseling Assistant</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {userChoices.length} College Choices Added
              </span>
            </div>
            <h2 style={{ fontSize: '1.5rem', margin: 0 }}>
              Preference Order Choice Builder
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {userChoices.length > 0 && (
              <>
                <button onClick={handleDownloadCSV} className="btn btn-secondary btn-sm">
                  <Download size={14} /> Download CSV
                </button>
                <button onClick={handlePrint} className="btn btn-secondary btn-sm">
                  <Printer size={14} /> Print List
                </button>
                <button onClick={handleClearAll} className="btn btn-outline btn-sm" style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }}>
                  <Trash2 size={14} /> Clear All
                </button>
              </>
            )}
            <button onClick={onAddPresetChoices} className="btn btn-primary btn-sm">
              <Sparkles size={14} /> Auto-Recommend Choices
            </button>
          </div>
        </div>

        {/* Strategy Advisory Banner */}
        <div style={{
          background: isBalanced ? 'var(--success-bg)' : 'var(--warning-bg)',
          border: `1px solid ${isBalanced ? 'rgba(16, 185, 129, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`,
          borderRadius: 'var(--radius-md)',
          padding: '1.25rem',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.85rem',
        }}>
          {isBalanced ? (
            <CheckCircle2 size={24} color="var(--success-color)" style={{ shrink: 0, marginTop: '2px' }} />
          ) : (
            <AlertTriangle size={24} color="var(--warning-color)" style={{ shrink: 0, marginTop: '2px' }} />
          )}
          <div>
            <h4 style={{ margin: 0, fontSize: '1.05rem', color: isBalanced ? 'var(--success-color)' : 'var(--warning-color)' }}>
              {isBalanced ? 'Balanced Choice Strategy Detected!' : 'Choice Filling Recommendation'}
            </h4>
            <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-main)', lineHeight: '1.4' }}>
              Current Choice Breakdown: <strong>{highCount} Safe (High)</strong>, <strong>{mediumCount} Target (Medium)</strong>, <strong>{lowCount} Reach (Low)</strong>.
              {isBalanced
                ? ' Your list has a healthy mix of high-probablity safe options and ambitious top colleges to maximize allotment chance.'
                : ' AICTE recommends adding at least 2 Safe (High Chance) choices at the bottom of your preference list to prevent non-allotment in Round 1.'}
            </p>
          </div>
        </div>

        {/* Choices List Table */}
        {userChoices.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1.5rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)' }}>
            <ListOrdered size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
            <h3>Your PMSSS Preference List is Empty</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', maxWidth: '500px', margin: '0 auto 1.5rem auto' }}>
              Browse the College Predictor tab and click "Add Choice" or click below to generate an auto-recommended list based on your merit rank.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <button onClick={onGoToPredictor} className="btn btn-secondary">
                <Plus size={16} /> Browse College Database
              </button>
              <button onClick={onAddPresetChoices} className="btn btn-primary">
                <Sparkles size={16} /> Auto-Generate Recommended List
              </button>
            </div>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border-color)', textAlign: 'left' }}>
                  <th style={{ padding: '0.85rem 0.5rem', color: 'var(--text-muted)', width: '60px' }}>Priority</th>
                  <th style={{ padding: '0.85rem 0.5rem', color: 'var(--text-muted)' }}>College Name</th>
                  <th style={{ padding: '0.85rem 0.5rem', color: 'var(--text-muted)' }}>Location</th>
                  <th style={{ padding: '0.85rem 0.5rem', color: 'var(--text-muted)' }}>Cutoff Rank</th>
                  <th style={{ padding: '0.85rem 0.5rem', color: 'var(--text-muted)' }}>Allotment Chance</th>
                  <th style={{ padding: '0.85rem 0.5rem', color: 'var(--text-muted)', textAlign: 'right' }}>Reorder / Action</th>
                </tr>
              </thead>
              <tbody>
                {userChoices.map((item, index) => (
                  <tr
                    key={item.id}
                    style={{
                      borderBottom: '1px solid var(--border-color)',
                      transition: 'background-color 0.15s ease',
                    }}
                  >
                    <td style={{ padding: '1rem 0.5rem', fontWeight: '800', fontFamily: 'Outfit' }}>
                      <span style={{
                        background: 'var(--primary-light)',
                        color: 'var(--primary)',
                        padding: '0.35rem 0.65rem',
                        borderRadius: 'var(--radius-sm)',
                      }}>
                        #{index + 1}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      <div style={{ fontWeight: '700', color: 'var(--text-main)' }}>{item.name}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.courses ? item.courses[0] : 'All Branches'}</div>
                    </td>
                    <td style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>
                      {item.location}, {item.state}
                    </td>
                    <td style={{ padding: '1rem 0.5rem', fontWeight: '600' }}>
                      {item.cutoffForCategory}% (~#{item.cutoffRankForCategory})
                    </td>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      <span className="badge" style={{ background: item.chanceBg, color: item.chanceColor }}>
                        {item.chanceCategory} Chance
                      </span>
                    </td>
                    <td style={{ padding: '1rem 0.5rem', textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.35rem' }}>
                        <button
                          onClick={() => handleMoveUp(index)}
                          disabled={index === 0}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '0.35rem 0.5rem', opacity: index === 0 ? 0.4 : 1 }}
                          title="Move priority up"
                        >
                          <ArrowUp size={14} />
                        </button>
                        <button
                          onClick={() => handleMoveDown(index)}
                          disabled={index === userChoices.length - 1}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '0.35rem 0.5rem', opacity: index === userChoices.length - 1 ? 0.4 : 1 }}
                          title="Move priority down"
                        >
                          <ArrowDown size={14} />
                        </button>
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="btn btn-outline btn-sm"
                          style={{ padding: '0.35rem 0.5rem', color: 'var(--danger-color)', borderColor: 'rgba(239, 68, 68, 0.4)' }}
                          title="Remove from preference list"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}
