import React, { useState } from 'react';
import { calculateScholarship } from '../utils/rankCalculator';
import { STREAMS } from '../data/pmsssData';
import { IndianRupee, ShieldCheck, AlertCircle, Sparkles, Wallet, Calendar, CheckCircle2 } from 'lucide-react';

export default function ScholarshipCalculator({ currentIncome, currentStream }) {
  const [income, setIncome] = useState(currentIncome || 350000);
  const [stream, setStream] = useState(currentStream || 'engineering');

  const calc = calculateScholarship(income, stream);
  const selectedStreamObj = STREAMS.find((s) => s.id === stream) || STREAMS[0];

  // Duration in years (4 years for engg/nursing/pharmacy, 3 for general degree, 5 for arch)
  const years = stream === 'architecture' ? 5 : stream === 'general_degree' ? 3 : 4;
  const cumulativeMaintenance = calc.isEligibleIncome ? calc.maintenanceAllowance * years : 0;
  const cumulativeTuition = calc.isEligibleIncome ? calc.maxAcademicFee * years : 0;
  const totalCumulative = cumulativeMaintenance + cumulativeTuition;

  return (
    <div className="animate-fade-in" style={{ padding: '1rem 0' }}>
      <div className="card glass-panel" style={{ padding: '2rem' }}>
        
        {/* Header */}
        <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1.25rem', marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-primary">AICTE PMSSS Financial Grant Schema</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Income Ceiling: ₹8.00 Lakhs / Year</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', margin: 0 }}>
            PMSSS Scholarship & Monthly Allowance Calculator
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>
            Calculate academic tuition fee reimbursement and direct monthly DBT hostel/maintenance allowance payouts
          </p>
        </div>

        {/* Input Controls Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          
          {/* Family Annual Income */}
          <div className="form-group">
            <label className="form-label" htmlFor="calc-income">
              <IndianRupee size={16} color="var(--primary)" />
              Family Annual Income (₹ INR)
            </label>
            <input
              id="calc-income"
              type="number"
              className="form-control"
              step="25000"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              placeholder="e.g. 400000"
            />
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              As per official Revenue Authority Income Certificate of J&K / Ladakh
            </span>
          </div>

          {/* Academic Stream */}
          <div className="form-group">
            <label className="form-label" htmlFor="calc-stream">
              Academic Degree Stream
            </label>
            <select
              id="calc-stream"
              className="form-select"
              value={stream}
              onChange={(e) => setStream(e.target.value)}
            >
              {STREAMS.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Duration: {years} Years Course
            </span>
          </div>

        </div>

        {/* Status Alert Banner */}
        <div style={{
          background: calc.isEligibleIncome ? 'var(--success-bg)' : 'var(--danger-bg)',
          border: `1px solid ${calc.isEligibleIncome ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
          borderRadius: 'var(--radius-md)',
          padding: '1.25rem',
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.85rem',
        }}>
          {calc.isEligibleIncome ? (
            <ShieldCheck size={28} color="var(--success-color)" />
          ) : (
            <AlertCircle size={28} color="var(--danger-color)" />
          )}
          <div>
            <h4 style={{ margin: 0, color: calc.isEligibleIncome ? 'var(--success-color)' : 'var(--danger-color)', fontSize: '1.1rem' }}>
              {calc.isEligibleIncome ? '100% Eligible for Full AICTE PMSSS Financial Grant!' : 'Income Exceeds Maximum PMSSS Limit'}
            </h4>
            <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-main)' }}>
              {calc.isEligibleIncome
                ? 'Your family annual income falls within the ₹8,00,000 ceiling limit. You are eligible for both Academic Fee Waiver and Maintenance DBT Allowance.'
                : 'PMSSS rules stipulate family annual income must not exceed ₹8.00 Lakhs. Candidates exceeding this limit are not eligible for scholarship disbursements.'}
            </p>
          </div>
        </div>

        {/* Annual Breakdown Cards */}
        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Annual Benefit Breakdown (Per Academic Year)</h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
          
          {/* Card 1: Academic Tuition Fee */}
          <div style={{
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '1.5rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', marginBottom: '0.75rem' }}>
              <Wallet size={20} />
              <span style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>Academic Tuition Fee Waiver</span>
            </div>
            <div style={{ fontSize: '2.2rem', fontWeight: '800', fontFamily: 'Outfit', color: 'var(--text-main)' }}>
              ₹{calc.isEligibleIncome ? calc.maxAcademicFee.toLocaleString() : '0'} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ year</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: '1.4' }}>
              Paid directly by AICTE to the allotted institute to cover tuition, examination, lab, library, and internet fees.
            </p>
          </div>

          {/* Card 2: Monthly Maintenance Allowance */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 182, 212, 0.12) 100%)',
            border: '1.5px solid var(--success-color)',
            borderRadius: 'var(--radius-md)',
            padding: '1.5rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success-color)', marginBottom: '0.75rem' }}>
              <Calendar size={20} />
              <span style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>Maintenance DBT Allowance</span>
            </div>
            <div style={{ fontSize: '2.2rem', fontWeight: '800', fontFamily: 'Outfit', color: 'var(--text-main)' }}>
              ₹{calc.isEligibleIncome ? calc.maintenanceAllowance.toLocaleString() : '0'} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ year</span>
            </div>
            <div style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--success-color)', marginTop: '0.35rem' }}>
              ₹10,000 / Month (10 Installments via Aadhaar Direct Benefit Transfer)
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: '1.4' }}>
              Credited directly to the student's personal savings account for hostel, mess, books, and living expenses.
            </p>
          </div>

        </div>

        {/* Total Course Duration Cumulative Summary Widget */}
        <div style={{
          background: 'var(--hero-gradient)',
          color: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          padding: '2rem',
          boxShadow: 'var(--shadow-lg)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
            <Sparkles size={20} />
            <span style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Full Course Lifetime Value</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.8rem', color: '#ffffff', margin: 0 }}>
                Total Scholarship Package ({years} Years Degree)
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: '0.25rem 0 0 0' }}>
                Cumulative financial assistance provided by Government of India under PMSSS
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '3rem', fontWeight: '800', fontFamily: 'Outfit', color: '#38bdf8', lineHeight: '1' }}>
                ₹{totalCumulative.toLocaleString()}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#cbd5e1', marginTop: '0.35rem' }}>
                (₹{cumulativeTuition.toLocaleString()} Fee Waiver + ₹{cumulativeMaintenance.toLocaleString()} Living Stipend)
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
