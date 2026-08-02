import React from 'react';
import { CATEGORIES, STREAMS } from '../data/pmsssData';
import { Award, Percent, Users, BookOpen, DollarSign, MapPin, Sparkles, Check } from 'lucide-react';

export default function RankForm({ formData, setFormData, onSubmit }) {
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const presetPercentages = [96.5, 92.0, 87.5, 82.0, 75.0, 68.0];

  return (
    <div className="card glass-panel animate-fade-in" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <div style={{ background: 'var(--primary-light)', padding: '0.6rem', borderRadius: '10px', color: 'var(--primary)' }}>
          <Sparkles size={22} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.4rem', margin: 0 }}>Enter Your Academic Profile</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
            Fill in your 12th marks and category to generate instant merit rank predictions
          </p>
        </div>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
        {/* Stream Selector Cards */}
        <div className="form-group" style={{ marginBottom: '1.75rem' }}>
          <label className="form-label">
            <BookOpen size={16} color="var(--primary)" />
            Select Your Target PMSSS Stream
          </label>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '0.85rem',
            marginTop: '0.5rem',
          }}>
            {STREAMS.map((s) => {
              const isSelected = formData.stream === s.id;
              return (
                <div
                  key={s.id}
                  onClick={() => handleChange('stream', s.id)}
                  style={{
                    padding: '1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    background: isSelected ? 'var(--primary-light)' : 'var(--bg-card)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    position: 'relative',
                  }}
                >
                  {isSelected && (
                    <span style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      background: 'var(--primary)',
                      color: '#fff',
                      borderRadius: '50%',
                      width: '20px',
                      height: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <Check size={12} />
                    </span>
                  )}
                  <div style={{ fontWeight: '700', fontSize: '0.95rem', color: isSelected ? 'var(--primary)' : 'var(--text-main)', marginBottom: '0.25rem' }}>
                    {s.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.3' }}>
                    {s.description}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          
          {/* Class 12 Percentage Input */}
          <div className="form-group">
            <label className="form-label" htmlFor="percentage-input">
              <Percent size={16} color="var(--primary)" />
              Class 12th Marks Percentage (%)
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="percentage-input"
                type="number"
                step="0.1"
                min="40"
                max="100"
                required
                className="form-control"
                style={{ paddingRight: '2.5rem', fontSize: '1.1rem', fontWeight: '700' }}
                value={formData.percentage}
                onChange={(e) => handleChange('percentage', e.target.value)}
                placeholder="e.g. 88.5"
              />
              <span style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', fontWeight: '700', color: 'var(--text-muted)' }}>
                %
              </span>
            </div>

            {/* Quick Presets */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Quick set:</span>
              {presetPercentages.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleChange('percentage', val)}
                  style={{
                    border: '1px solid var(--border-color)',
                    background: formData.percentage === val ? 'var(--primary)' : 'var(--bg-subtle)',
                    color: formData.percentage === val ? '#fff' : 'var(--text-main)',
                    fontSize: '0.75rem',
                    padding: '0.15rem 0.5rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  {val}%
                </button>
              ))}
            </div>
          </div>

          {/* Category Dropdown */}
          <div className="form-group">
            <label className="form-label" htmlFor="category-select">
              <Users size={16} color="var(--primary)" />
              Reservation Category
            </label>
            <select
              id="category-select"
              className="form-select"
              style={{ fontSize: '0.95rem', fontWeight: '600' }}
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name} ({cat.quota})
                </option>
              ))}
            </select>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Select valid category registered on PMSSS portal
            </span>
          </div>

        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
          
          {/* Family Annual Income */}
          <div className="form-group">
            <label className="form-label" htmlFor="income-input">
              <DollarSign size={16} color="var(--primary)" />
              Family Annual Income (₹ INR)
            </label>
            <input
              id="income-input"
              type="number"
              step="25000"
              min="0"
              max="1500000"
              className="form-control"
              value={formData.income}
              onChange={(e) => handleChange('income', e.target.value)}
              placeholder="e.g. 450000"
            />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.35rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Limit: Max ₹8,00,000 / year
              </span>
              <span className={`badge ${parseFloat(formData.income || 0) <= 800000 ? 'badge-success' : 'badge-danger'}`} style={{ fontSize: '0.7rem' }}>
                {parseFloat(formData.income || 0) <= 800000 ? 'Eligible for PMSSS' : 'Exceeds Income Cap'}
              </span>
            </div>
          </div>

          {/* Domicile Region */}
          <div className="form-group">
            <label className="form-label" htmlFor="region-select">
              <MapPin size={16} color="var(--primary)" />
              Domicile Union Territory
            </label>
            <select
              id="region-select"
              className="form-select"
              value={formData.region}
              onChange={(e) => handleChange('region', e.target.value)}
            >
              <option value="Kashmir">Jammu & Kashmir (Kashmir Division)</option>
              <option value="Jammu">Jammu & Kashmir (Jammu Division)</option>
              <option value="Leh">Ladakh (Leh District)</option>
              <option value="Kargil">Ladakh (Kargil District)</option>
            </select>
          </div>

        </div>

        {/* Form Action Submit Button */}
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', maxWidth: '400px' }}>
            <Award size={20} />
            <span>Generate Rank & Admission Report</span>
          </button>
        </div>

      </form>
    </div>
  );
}
