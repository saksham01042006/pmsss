import React from 'react';
import { Search, Filter, MapPin, Award, BookOpen, ExternalLink, Plus, Check, Scale, ShieldCheck, Star, Users, RefreshCw } from 'lucide-react';
import { STREAMS, COLLEGES } from '../data/pmsssData';

export default function CollegePredictor({
  colleges,
  predictedRank,
  category,
  stream,
  setStream,
  searchKeyword,
  setSearchKeyword,
  filterState,
  setFilterState,
  filterChance,
  setFilterChance,
  onAddChoice,
  userChoices,
  onCompareCollege,
  compareList
}) {
  // Extract all unique states from full dataset so all options are always visible
  const allStates = Array.from(new Set(COLLEGES.map((c) => c.state))).sort();

  const handleClearFilters = () => {
    setSearchKeyword('');
    setFilterState('all');
    setFilterChance('all');
    if (setStream) setStream('all');
  };

  const hasActiveFilters = searchKeyword.trim() !== '' || filterState !== 'all' || filterChance !== 'all' || stream !== 'all';

  return (
    <div className="animate-fade-in" style={{ padding: '1rem 0' }}>
      
      {/* Top Title & Filters Bar */}
      <div className="card glass-panel" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', margin: 0 }}>
              PMSSS Official 2026 Seat Matrix & Colleges
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
              Calculated based on your predicted merit rank and official AICTE seat allotment database
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <RefreshCw size={14} /> Clear Filters
              </button>
            )}

            {predictedRank && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--primary-light)', padding: '0.4rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                <Award size={16} color="var(--primary)" />
                <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>
                  Your Rank: #{predictedRank.overallRank.toLocaleString()} (Category: {category})
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Filter Input Controls Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem' }}>
          
          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search college, AISHE code, city, or course (e.g. PEC, U-0080, DU, CSE)..."
              className="form-control"
              style={{ paddingLeft: '2.5rem' }}
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>

          {/* Stream Filter */}
          <div>
            <select
              className="form-select"
              value={stream || 'all'}
              onChange={(e) => setStream && setStream(e.target.value)}
            >
              <option value="all">All Academic Streams</option>
              {STREAMS.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          {/* State Filter */}
          <div>
            <select
              className="form-select"
              value={filterState}
              onChange={(e) => setFilterState(e.target.value)}
            >
              <option value="all">All States & Regions</option>
              {allStates.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* Admission Chance Filter */}
          <div>
            <select
              className="form-select"
              value={filterChance}
              onChange={(e) => setFilterChance(e.target.value)}
            >
              <option value="all">All Admission Probabilities</option>
              <option value="high">High Chance (Safe)</option>
              <option value="medium">Medium Chance (Target)</option>
              <option value="low">Low Chance (Reach)</option>
            </select>
          </div>

        </div>
      </div>

      {/* Showing count indicator */}
      <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        <span>Showing <strong>{colleges.length}</strong> matching PMSSS institutions</span>
      </div>

      {/* College List Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.25rem' }}>
        {colleges.map((college) => {
          const isAdded = userChoices.some((ch) => ch.id === college.id);
          const isCompared = compareList.some((ch) => ch.id === college.id);

          return (
            <div
              key={college.id}
              className="card glass-panel"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '1.5rem',
                position: 'relative',
                borderTop: `4px solid ${college.chanceColor}`,
              }}
            >
              <div>
                {/* Top Badges */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <span className="badge" style={{ background: college.chanceBg, color: college.chanceColor }}>
                    {college.chanceLabel}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    {college.aisheCode && (
                      <span className="badge badge-primary" style={{ fontSize: '0.68rem' }}>
                        AISHE {college.aisheCode}
                      </span>
                    )}
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                      NIRF #{college.nirfRank || 'N/A'}
                    </span>
                  </div>
                </div>

                {/* College Name & Location */}
                <h3 style={{ fontSize: '1.15rem', lineHeight: '1.3', marginBottom: '0.35rem' }}>
                  {college.name}
                </h3>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <MapPin size={14} color="var(--primary)" />
                    {college.location}, {college.state}
                  </span>
                  <span>•</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#f59e0b', fontWeight: '700' }}>
                    <Star size={14} fill="#f59e0b" /> {college.rating}
                  </span>
                  <span>•</span>
                  <span>{college.type}</span>
                </div>

                {/* Cutoff Rank & Match Bar */}
                <div style={{
                  background: 'var(--bg-subtle)',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '1rem',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.35rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Historical Category Cutoff ({category}):</span>
                    <strong style={{ color: 'var(--text-main)' }}>{college.cutoffForCategory}% (~#{college.cutoffRankForCategory})</strong>
                  </div>

                  {/* Score Bar */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <div style={{ flex: 1, height: '6px', background: 'var(--border-color)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: `${college.matchScore}%`, background: college.chanceColor, height: '100%', borderRadius: '3px' }} />
                    </div>
                    <span style={{ fontSize: '0.78rem', fontWeight: '800', color: college.chanceColor }}>
                      {college.matchScore}% Match
                    </span>
                  </div>
                </div>

                {/* Courses Pill Tags */}
                  <div style={{ marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      Available PMSSS Courses ({college.courses.length}):
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', maxHeight: '120px', overflowY: 'auto' }}>
                    {college.courses.map((course, i) => (
                      <span key={i} style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-color)', padding: '0.15rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem' }}>
                        {course}
                      </span>
                    ))}
                  </div>

                {/* Highlights */}
                {college.highlights && (
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <ShieldCheck size={14} color="var(--success-color)" />
                    <span>{college.highlights[0]}</span>
                  </div>
                )}
              </div>

              {/* Card Bottom Actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border-color)' }}>
                <button
                  onClick={() => onAddChoice(college)}
                  disabled={isAdded}
                  className={`btn ${isAdded ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                  style={{ flex: 1 }}
                >
                  {isAdded ? (
                    <>
                      <Check size={14} /> Added to Preference
                    </>
                  ) : (
                    <>
                      <Plus size={14} /> Add Choice
                    </>
                  )}
                </button>

                <button
                  onClick={() => onCompareCollege(college)}
                  className={`btn ${isCompared ? 'btn-primary' : 'btn-outline'} btn-sm`}
                  title="Compare college"
                >
                  <Scale size={14} />
                  <span>{isCompared ? 'Comparing' : 'Compare'}</span>
                </button>

                <a
                  href={college.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  title="Visit official college website"
                  style={{ padding: '0.4rem 0.6rem' }}
                >
                  <ExternalLink size={14} />
                </a>
              </div>

            </div>
          );
        })}
      </div>

      {colleges.length === 0 && (
        <div className="card glass-panel" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
          <BookOpen size={48} color="var(--primary)" style={{ marginBottom: '1rem', opacity: 0.8 }} />
          <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>No Colleges Match Your Selected Filters</h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto 1.5rem auto', fontSize: '0.9rem' }}>
            No PMSSS institutions match your active combination of keyword search, state region, academic stream, and admission chance level.
          </p>
          <button onClick={handleClearFilters} className="btn btn-primary">
            <RefreshCw size={16} /> Reset All Filters & View All Colleges
          </button>
        </div>
      )}

    </div>
  );
}
