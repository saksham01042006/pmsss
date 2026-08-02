import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import { HISTORICAL_STATISTICS } from '../data/pmsssData';
import { BarChart2, PieChart, TrendingUp } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function AnalyticsCharts() {
  // Chart 1 Data: Rank vs Percentage Curve
  const rankCurveData = {
    labels: ['99%', '95%', '90%', '85%', '80%', '75%', '70%', '65%', '60%'],
    datasets: [
      {
        label: 'PMSSS Overall Merit Rank',
        data: [85, 560, 1960, 4960, 8960, 12700, 16460, 19200, 21960],
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.15)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  // Chart 2 Data: Category Quota Distribution
  const categoryQuotaData = {
    labels: HISTORICAL_STATISTICS.categoryBreakdown.map((c) => c.category),
    datasets: [
      {
        label: 'Seat Quota (%)',
        data: HISTORICAL_STATISTICS.categoryBreakdown.map((c) => c.percentage),
        backgroundColor: [
          '#6366f1', // OM
          '#06b6d4', // SEBC
          '#10b981', // ST
          '#f59e0b', // SC
          '#ec4899', // PWD
        ],
        borderWidth: 1,
      },
    ],
  };

  // Chart 3 Data: State Distribution
  const stateData = {
    labels: HISTORICAL_STATISTICS.topDestinationStates.map((s) => s.state),
    datasets: [
      {
        label: 'PMSSS Students Allotted',
        data: HISTORICAL_STATISTICS.topDestinationStates.map((s) => s.count),
        backgroundColor: '#06b6d4',
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#94a3b8',
          font: { family: 'Outfit', size: 12 },
        },
      },
    },
    scales: {
      x: {
        ticks: { color: '#94a3b8' },
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
      },
      y: {
        ticks: { color: '#94a3b8' },
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
      },
    },
  };

  return (
    <div className="animate-fade-in" style={{ padding: '1rem 0' }}>
      
      {/* Header */}
      <div className="card glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1.25rem', marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge badge-primary">AICTE PMSSS Seat Allocation Data</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', margin: 0 }}>
            Visual Analytics & Historical Cutoff Trends
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>
            Data-driven insights into merit rank distribution, category quota seats, and top destination states
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          
          {/* Chart 1: Rank Curve */}
          <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>
              <TrendingUp size={20} />
              <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Merit Rank vs 12th Percentage Curve</h3>
            </div>
            <div style={{ height: '260px' }}>
              <Line data={rankCurveData} options={chartOptions} />
            </div>
          </div>

          {/* Chart 2: Category Quotas */}
          <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--secondary)' }}>
              <PieChart size={20} />
              <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Category Reservation Quota Share</h3>
            </div>
            <div style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Doughnut
                data={categoryQuotaData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } },
                }}
              />
            </div>
          </div>

        </div>

        {/* Chart 3: Top States */}
        <div style={{ marginTop: '1.5rem', background: 'var(--bg-subtle)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--success-color)' }}>
            <BarChart2 size={20} />
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Top Student Allotment Regions & Destination States</h3>
          </div>
          <div style={{ height: '260px' }}>
            <Bar data={stateData} options={chartOptions} />
          </div>
        </div>

      </div>

    </div>
  );
}
