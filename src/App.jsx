import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RankForm from './components/RankForm';
import PredictionResults from './components/PredictionResults';
import CollegePredictor from './components/CollegePredictor';
import ChoiceBuilder from './components/ChoiceBuilder';
import ScholarshipCalculator from './components/ScholarshipCalculator';
import CounselingGuide from './components/CounselingGuide';
import AnalyticsCharts from './components/AnalyticsCharts';
import CollegeComparer from './components/CollegeComparer';
import { predictColleges, calculateRank } from './utils/rankCalculator';
import { Award, Heart, ShieldCheck, Sparkles, ExternalLink } from 'lucide-react';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [activeTab, setActiveTab] = useState('predictor');

  // Student Profile Form State
  const [formData, setFormData] = useState({
    percentage: 88.5,
    category: 'OM',
    stream: 'engineering',
    income: 450000,
    region: 'Kashmir',
  });

  // Prediction State
  const [userChoices, setUserChoices] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [showComparer, setShowComparer] = useState(false);

  // Filters State for College Predictor
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filterState, setFilterState] = useState('all');
  const [filterChance, setFilterChance] = useState('all');

  // Toast notification state
  const [toastMessage, setToastMessage] = useState('');

  // Synchronize dark/light theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Compute prediction dynamically whenever inputs or filters change
  const predictionData = React.useMemo(() => {
    return predictColleges(
      formData.percentage,
      formData.category,
      formData.stream,
      searchKeyword,
      filterState,
      filterChance
    );
  }, [formData.percentage, formData.category, formData.stream, searchKeyword, filterState, filterChance]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleFormSubmit = () => {
    showToast('Rank and admission probabilities successfully updated!');
  };

  const handleAddChoice = (college) => {
    if (!userChoices.some((c) => c.id === college.id)) {
      setUserChoices((prev) => [...prev, college]);
      showToast(`Added "${college.name}" to your Preference Choice List!`);
    }
  };

  const handleCompareCollege = (college) => {
    if (compareList.some((c) => c.id === college.id)) {
      setCompareList(compareList.filter((c) => c.id !== college.id));
    } else {
      if (compareList.length >= 3) {
        showToast('Maximum 3 colleges can be compared at once.');
        return;
      }
      const updated = [...compareList, college];
      setCompareList(updated);
      setShowComparer(true);
    }
  };

  const handleRemoveFromCompare = (id) => {
    const updated = compareList.filter((c) => c.id !== id);
    setCompareList(updated);
    if (updated.length === 0) setShowComparer(false);
  };

  const handleAddPresetChoices = () => {
    if (predictionData && predictionData.colleges.length > 0) {
      // Pick top 3 High, top 2 Medium, top 1 Low
      const highColleges = predictionData.colleges.filter((c) => c.chanceCategory === 'High').slice(0, 3);
      const mediumColleges = predictionData.colleges.filter((c) => c.chanceCategory === 'Medium').slice(0, 2);
      const lowColleges = predictionData.colleges.filter((c) => c.chanceCategory === 'Low').slice(0, 1);

      const recommended = [...lowColleges, ...mediumColleges, ...highColleges];
      setUserChoices(recommended);
      showToast('Auto-generated balanced choice filling list!');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Toast Banner */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 2000,
          background: 'var(--accent-gradient)',
          color: '#ffffff',
          padding: '0.85rem 1.5rem',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)',
          fontSize: '0.9rem',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          animation: 'fadeIn 0.3s ease',
        }}>
          <Sparkles size={18} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Navbar Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Body View */}
      <main style={{ flex: 1, paddingBottom: '3rem' }}>
        
        {/* Tab 1: Rank Predictor (Hero + Form + Results) */}
        {activeTab === 'predictor' && (
          <>
            <Hero
              onStartPrediction={() => {
                const el = document.getElementById('rank-form-anchor');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onExploreColleges={() => setActiveTab('colleges')}
            />

            <div className="container" id="rank-form-anchor" style={{ marginTop: '2rem' }}>
              <RankForm
                formData={formData}
                setFormData={setFormData}
                onSubmit={() => {
                  handleFormSubmit();
                  const el = document.getElementById('results-anchor');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              />

              <div id="results-anchor">
                {predictionData && (
                  <PredictionResults
                    rankData={predictionData.predictedRank}
                    collegeSummary={{
                      highCount: predictionData.highCount,
                      mediumCount: predictionData.mediumCount,
                      lowCount: predictionData.lowCount,
                    }}
                    onGoToColleges={() => setActiveTab('colleges')}
                    onGoToChoices={() => setActiveTab('choices')}
                  />
                )}
              </div>
            </div>
          </>
        )}

        {/* Tab 2: College & Cutoff Predictor */}
        {activeTab === 'colleges' && predictionData && (
          <div className="container" style={{ marginTop: '1.5rem' }}>
            <CollegePredictor
              colleges={predictionData.colleges}
              predictedRank={predictionData.predictedRank}
              category={formData.category}
              stream={formData.stream}
              setStream={(st) => setFormData((prev) => ({ ...prev, stream: st }))}
              searchKeyword={searchKeyword}
              setSearchKeyword={setSearchKeyword}
              filterState={filterState}
              setFilterState={setFilterState}
              filterChance={filterChance}
              setFilterChance={setFilterChance}
              onAddChoice={handleAddChoice}
              userChoices={userChoices}
              onCompareCollege={handleCompareCollege}
              compareList={compareList}
            />
          </div>
        )}

        {/* Tab 3: Preference Choice Filling List Builder */}
        {activeTab === 'choices' && (
          <div className="container" style={{ marginTop: '1.5rem' }}>
            <ChoiceBuilder
              userChoices={userChoices}
              setUserChoices={setUserChoices}
              onAddPresetChoices={handleAddPresetChoices}
              onGoToPredictor={() => setActiveTab('colleges')}
            />
          </div>
        )}

        {/* Tab 4: Scholarship & Financial Grant Calculator */}
        {activeTab === 'scholarship' && (
          <div className="container" style={{ marginTop: '1.5rem' }}>
            <ScholarshipCalculator
              currentIncome={formData.income}
              currentStream={formData.stream}
            />
          </div>
        )}

        {/* Tab 5: Counseling Roadmap & Nodal Verification Directory */}
        {activeTab === 'guide' && (
          <div className="container" style={{ marginTop: '1.5rem' }}>
            <CounselingGuide />
          </div>
        )}

        {/* Tab 6: Visual Analytics & Historical Trends */}
        {activeTab === 'analytics' && (
          <div className="container" style={{ marginTop: '1.5rem' }}>
            <AnalyticsCharts />
          </div>
        )}

      </main>

      {/* Floating Compare Bar (if colleges selected for comparison) */}
      {compareList.length > 0 && !showComparer && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 900,
          background: 'var(--bg-card)',
          border: '1.5px solid var(--primary)',
          boxShadow: 'var(--shadow-glow)',
          borderRadius: 'var(--radius-full)',
          padding: '0.65rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}>
          <span style={{ fontSize: '0.88rem', fontWeight: '700' }}>
            {compareList.length} Colleges Selected for Comparison
          </span>
          <button onClick={() => setShowComparer(true)} className="btn btn-primary btn-sm">
            View Side-by-Side Comparison
          </button>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {showComparer && (
        <CollegeComparer
          compareList={compareList}
          onClose={() => setShowComparer(false)}
          onRemoveFromCompare={handleRemoveFromCompare}
          onAddChoice={handleAddChoice}
          userChoices={userChoices}
          category={formData.category}
        />
      )}

      {/* Footer Component */}
      <footer style={{
        background: 'var(--bg-card)',
        borderTop: '1px solid var(--border-color)',
        padding: '2.5rem 0',
        color: 'var(--text-muted)',
        fontSize: '0.88rem',
      }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-main)', fontWeight: '700', fontFamily: 'Outfit', fontSize: '1.1rem' }}>
                <Award color="var(--primary)" size={20} />
                PMSSS Rank Predictor & Counseling Assistant 2026
              </div>
              <p style={{ maxWidth: '480px', lineHeight: '1.5', margin: 0 }}>
                Dedicated to helping students from Jammu, Kashmir, and Ladakh navigate AICTE Prime Minister's Special Scholarship Scheme counseling, cutoffs, and seat allotment.
              </p>
            </div>

            <div>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Official AICTE Links</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <li>
                  <a href="https://www.aicte-india.org/PMSSS2026" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    AICTE Official PMSSS Portal <ExternalLink size={12} />
                  </a>
                </li>
                <li>
                  <a href="https://www.jkbopee.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    JKBOPEE Official Portal <ExternalLink size={12} />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8rem' }}>
            <span>© 2026 PMSSS Rank Predictor Engine. Designed with excellence for J&K & Ladakh Students.</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              Made with <Heart size={14} color="#ef4444" fill="#ef4444" /> for AICTE PMSSS Applicants
            </span>
          </div>
        </div>
      </footer>

      {/* Vercel Web Analytics */}
      <Analytics />

    </div>
  );
}
