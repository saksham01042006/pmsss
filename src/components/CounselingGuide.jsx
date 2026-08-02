import React, { useState } from 'react';
import { COUNSELING_STEPS, NODAL_CENTERS } from '../data/pmsssData';
import { BookOpen, MapPin, Phone, CheckSquare, Calendar, FileText, ChevronRight, ShieldCheck, Search } from 'lucide-react';

export default function CounselingGuide() {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchNodal, setSearchNodal] = useState('');

  const requiredDocuments = [
    { title: 'Class 10th Standard Marks Sheet & Passing Certificate', desc: 'Issued by JKBOSE, CBSE, or ICSE board for DOB verification.' },
    { title: 'Class 12th Standard Marks Sheet', desc: 'Original statement of marks for aggregate percentage verification.' },
    { title: 'Domicile Certificate of Union Territory of J&K or Ladakh', desc: 'Mandatory proof of residence issued by Tehsildar / Competent Authority.' },
    { title: 'Family Annual Income Certificate', desc: 'Valid income certificate showing annual family income <= ₹8.00 Lakhs.' },
    { title: 'Category Certificate (SC / ST / SEBC / RBA / ALC / PWD)', desc: 'Issued by competent authority if claiming reservation benefits.' },
    { title: 'Aadhaar Card (Linked with Active Bank Account)', desc: 'Required for Direct Benefit Transfer (DBT) maintenance payouts.' },
    { title: 'PMSSS Online Registration Confirmation Printout', desc: 'Generated upon submitting application on AICTE portal.' },
  ];

  const filteredNodalCenters = NODAL_CENTERS.filter((center) => {
    const matchesRegion = selectedRegion === 'all' || center.region === selectedRegion;
    const matchesSearch = center.city.toLowerCase().includes(searchNodal.toLowerCase()) ||
                          center.name.toLowerCase().includes(searchNodal.toLowerCase()) ||
                          center.region.toLowerCase().includes(searchNodal.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <div className="animate-fade-in" style={{ padding: '1rem 0' }}>
      
      {/* 1. Step-by-Step Counseling Timeline */}
      <div className="card glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1.25rem', marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-primary">PMSSS 2026 Counseling Roadmap</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', margin: 0 }}>
            Step-by-Step Admission & Counseling Guide
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>
            Follow these official AICTE stages to ensure smooth seat allotment and scholarship grant release
          </p>
        </div>

        {/* Steps Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {COUNSELING_STEPS.map((step) => (
            <div
              key={step.step}
              style={{
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  fontFamily: 'Outfit',
                  fontWeight: '800',
                  fontSize: '0.85rem',
                  padding: '0.2rem 0.6rem',
                  borderRadius: 'var(--radius-sm)',
                }}>
                  Step 0{step.step}
                </span>

                <span className={`badge ${step.status === 'Completed' ? 'badge-success' : step.status === 'Active' ? 'badge-primary' : 'badge-warning'}`}>
                  {step.status}
                </span>
              </div>

              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>{step.title}</h3>
              
              <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.65rem' }}>
                <Calendar size={14} />
                <span>{step.date}</span>
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.45', marginBottom: '1rem' }}>
                {step.description}
              </p>

              {step.actionUrl ? (
                <a href={step.actionUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm" style={{ width: '100%' }}>
                  <span>{step.actionText}</span>
                  <ChevronRight size={14} />
                </a>
              ) : (
                <div style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <span>Status: {step.actionText}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Official Nodal Verification Centers Directory */}
      <div className="card glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span className="badge badge-success">Document Verification</span>
            </div>
            <h2 style={{ fontSize: '1.4rem', margin: 0 }}>
              PMSSS Nodal Verification Centers (J&K & Ladakh)
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
              Physical document verification must be completed at any of these designated government institutes
            </p>
          </div>

          {/* Region Filters & Search */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', width: '220px' }}>
              <Search size={14} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                className="form-control"
                style={{ paddingLeft: '2.2rem', fontSize: '0.85rem' }}
                placeholder="Search city or center..."
                value={searchNodal}
                onChange={(e) => setSearchNodal(e.target.value)}
              />
            </div>

            <select
              className="form-select"
              style={{ fontSize: '0.85rem', width: '180px' }}
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
            >
              <option value="all">All Regions</option>
              <option value="Kashmir Valley">Kashmir Valley</option>
              <option value="Jammu Region">Jammu Region</option>
              <option value="Ladakh">Ladakh</option>
            </select>
          </div>
        </div>

        {/* Nodal Centers Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {filteredNodalCenters.map((nc) => (
            <div
              key={nc.id}
              style={{
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span className="badge badge-primary" style={{ fontSize: '0.72rem' }}>{nc.region}</span>
                <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-main)' }}>{nc.city}</span>
              </div>

              <h4 style={{ fontSize: '1.05rem', margin: '0 0 0.5rem 0' }}>{nc.name}</h4>

              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.5rem' }}>
                <MapPin size={14} color="var(--primary)" />
                <span>{nc.name}, {nc.city}</span>
              </div>

              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Phone size={14} color="var(--success-color)" />
                <span>Helpline: <strong>{nc.contact}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Mandatory Documents Verification Checklist */}
      <div className="card glass-panel" style={{ padding: '2rem' }}>
        <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.4rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckSquare size={22} color="var(--success-color)" />
            Mandatory Original Document Checklist for Verification
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
            Bring original copies along with 2 sets of self-attested photocopies to your Nodal Center
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
          {requiredDocuments.map((doc, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem',
                background: 'var(--bg-subtle)',
                padding: '1rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
              }}
            >
              <div style={{ background: 'var(--success-bg)', padding: '0.35rem', borderRadius: '6px', color: 'var(--success-color)', marginTop: '2px' }}>
                <ShieldCheck size={18} />
              </div>
              <div>
                <div style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                  {doc.title}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.35' }}>
                  {doc.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
