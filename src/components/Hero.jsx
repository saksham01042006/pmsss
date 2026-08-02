import React from 'react';
import { Sparkles, GraduationCap, ShieldCheck, MapPin, IndianRupee, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Hero({ onStartPrediction, onExploreColleges }) {
  return (
    <section style={{
      position: 'relative',
      padding: '3rem 0 2.5rem 0',
      overflow: 'hidden',
    }}>
      {/* Glow background effects */}
      <div style={{
        position: 'absolute',
        top: '-100px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '350px',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, rgba(6, 182, 212, 0.1) 50%, transparent 70%)',
        filter: 'blur(50px)',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto' }}>
          
          {/* Tag Pill */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            borderRadius: 'var(--radius-full)',
            background: 'var(--primary-light)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            color: 'var(--primary)',
            fontSize: '0.85rem',
            fontWeight: '600',
            marginBottom: '1.25rem',
          }}>
            <Sparkles size={16} />
            <span>AICTE Prime Minister's Special Scholarship Scheme (PMSSS 2026)</span>
          </div>

          {/* Headline */}
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', lineHeight: '1.15', marginBottom: '1.25rem' }}>
            Predict Your <span className="gradient-text">PMSSS Merit Rank</span> & Unlock Top Indian Colleges
          </h1>

          {/* Description */}
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: '1.6' }}>
            Tailored specifically for students from <strong>Jammu & Kashmir</strong> and <strong>Ladakh</strong>. Estimate your overall & category merit rank, assess admission chances across premier Engineering, Nursing, Pharmacy & Degree colleges, and craft your choice filling strategy.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <button onClick={onStartPrediction} className="btn btn-primary btn-lg pulse-glow">
              <span>Predict My Rank Now</span>
              <ArrowRight size={18} />
            </button>
            <button onClick={onExploreColleges} className="btn btn-secondary btn-lg">
              <GraduationCap size={20} />
              <span>Explore Cutoffs & Colleges</span>
            </button>
          </div>

          {/* Key Feature Badges */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <CheckCircle2 size={16} color="var(--success-color)" /> Category Wise Cutoffs (OM/SC/ST/SEBC)
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <CheckCircle2 size={16} color="var(--success-color)" /> Instant Admission Probability Score
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <CheckCircle2 size={16} color="var(--success-color)" /> 100% Free AICTE Counseling Assistant
            </span>
          </div>

        </div>

        {/* Quick Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.25rem',
          marginTop: '3rem'
        }}>
          <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(99, 102, 241, 0.15)', padding: '0.85rem', borderRadius: '12px', color: 'var(--primary)' }}>
              <GraduationCap size={26} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800', fontFamily: 'Outfit' }}>5,000+</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Annual PMSSS Seats Allocated</div>
            </div>
          </div>

          <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.15)', padding: '0.85rem', borderRadius: '12px', color: 'var(--success-color)' }}>
              <IndianRupee size={26} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800', fontFamily: 'Outfit' }}>₹1.00 Lakh</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Annual Maintenance DBT Allowance</div>
            </div>
          </div>

          <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(6, 182, 212, 0.15)', padding: '0.85rem', borderRadius: '12px', color: 'var(--secondary)' }}>
              <ShieldCheck size={26} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800', fontFamily: 'Outfit' }}>Up to ₹1.25L</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>100% Tuition Fee Waiver Covered</div>
            </div>
          </div>

          <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(245, 158, 11, 0.15)', padding: '0.85rem', borderRadius: '12px', color: 'var(--warning-color)' }}>
              <MapPin size={26} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800', fontFamily: 'Outfit' }}>8 Nodal Centers</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Verification Centers in J&K & Ladakh</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
