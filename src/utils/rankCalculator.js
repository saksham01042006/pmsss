// PMSSS Merit Rank & Admission Probability Engine

import { HISTORICAL_STATISTICS, COLLEGES } from '../data/pmsssData';

/**
 * Calculates estimated PMSSS Overall Merit Rank, Category Rank, and Percentile
 * @param {number} percentage - Class 12th percentage (0 - 100)
 * @param {string} category - Category ID (OM, SC, STK, STL, SEBC, PWD)
 * @param {string} stream - Stream ID (engineering, nursing_pharmacy, general_degree, architecture)
 */
export function calculateRank(percentage, category = 'OM', stream = 'engineering') {
  const pct = Math.min(Math.max(parseFloat(percentage) || 0, 0), 100);
  const totalApplicants = HISTORICAL_STATISTICS.totalApplicants;

  // Non-linear distribution model for PMSSS merit list
  let estimatedOverallRank = 1;

  if (pct >= 98.0) {
    estimatedOverallRank = Math.max(1, Math.round((100 - pct) * 85 + 1));
  } else if (pct >= 95.0) {
    estimatedOverallRank = Math.round(171 + (98.0 - pct) * 130);
  } else if (pct >= 90.0) {
    estimatedOverallRank = Math.round(560 + (95.0 - pct) * 280);
  } else if (pct >= 85.0) {
    estimatedOverallRank = Math.round(1960 + (90.0 - pct) * 600);
  } else if (pct >= 80.0) {
    estimatedOverallRank = Math.round(4960 + (85.0 - pct) * 800);
  } else if (pct >= 70.0) {
    estimatedOverallRank = Math.round(8960 + (80.0 - pct) * 750);
  } else if (pct >= 60.0) {
    estimatedOverallRank = Math.round(16460 + (70.0 - pct) * 550);
  } else {
    estimatedOverallRank = Math.round(21960 + (60.0 - pct) * 250);
  }

  // Cap rank between 1 and total applicants
  estimatedOverallRank = Math.min(Math.max(1, estimatedOverallRank), totalApplicants);

  // Category Rank estimation multiplier based on quota share
  let categoryMultiplier = 0.5; // OM
  switch (category) {
    case 'OM':
      categoryMultiplier = 0.50;
      break;
    case 'SEBC':
      categoryMultiplier = 0.25;
      break;
    case 'STK':
      categoryMultiplier = 0.10;
      break;
    case 'STL':
      categoryMultiplier = 0.05;
      break;
    case 'SC':
      categoryMultiplier = 0.08;
      break;
    case 'PWD':
      categoryMultiplier = 0.04;
      break;
    default:
      categoryMultiplier = 0.50;
  }

  const estimatedCategoryRank = Math.max(1, Math.round(estimatedOverallRank * categoryMultiplier));
  const percentile = parseFloat((((totalApplicants - estimatedOverallRank) / totalApplicants) * 100).toFixed(2));

  // Determine score tier & status indicator
  let tier = 'Exceptional';
  let tierColor = '#10b981'; // emerald
  let tierBadge = 'Top 2% Tier';

  if (pct >= 95) {
    tier = 'Exceptional';
    tierColor = '#10b981';
    tierBadge = 'Top 2% Tier - Guaranteed Top Tier Allotment';
  } else if (pct >= 90) {
    tier = 'Very High';
    tierColor = '#06b6d4';
    tierBadge = 'High Merit - Premier Govt / DU Colleges';
  } else if (pct >= 82) {
    tier = 'Good';
    tierColor = '#3b82f6';
    tierBadge = 'Strong Merit - Autonomous & State Premier';
  } else if (pct >= 72) {
    tier = 'Moderate';
    tierColor = '#f59e0b';
    tierBadge = 'Moderate Merit - High Chance in Private/State Colleges';
  } else {
    tier = 'Competitive';
    tierColor = '#ef4444';
    tierBadge = 'Competitive - Selective Choice Filling Required';
  }

  return {
    percentage: pct,
    category,
    stream,
    overallRank: estimatedOverallRank,
    categoryRank: estimatedCategoryRank,
    percentile,
    tier,
    tierColor,
    tierBadge,
    totalApplicants,
  };
}

/**
 * Evaluates admission chance for all colleges based on rank and percentage
 */
export function predictColleges(percentage, category = 'OM', selectedStream = 'all', searchKeyword = '', filterState = 'all', filterChance = 'all') {
  const rankResult = calculateRank(percentage, category);
  const pct = rankResult.percentage;

  let list = COLLEGES.map((college) => {
    // Get college category cutoff
    const cutoffPct = college.cutoffPercentage[category] || college.cutoffPercentage['OM'] || 80.0;
    const cutoffRankVal = college.cutoffRank[category] || college.cutoffRank['OM'] || 2500;

    const diffPct = pct - cutoffPct;

    let chanceCategory = 'Low';
    let chanceLabel = 'Low Chance (Reach)';
    let chanceColor = 'var(--danger-color)';
    let chanceBg = 'var(--danger-bg)';
    let matchScore = 35;

    if (diffPct >= 0) {
      chanceCategory = 'High';
      chanceLabel = 'High Chance (Safe Choice)';
      chanceColor = 'var(--success-color)';
      chanceBg = 'var(--success-bg)';
      matchScore = Math.min(99, Math.round(85 + Math.min(diffPct * 2.5, 14)));
    } else if (diffPct >= -3.5) {
      chanceCategory = 'Medium';
      chanceLabel = 'Medium Chance (Target Choice)';
      chanceColor = 'var(--warning-color)';
      chanceBg = 'var(--warning-bg)';
      matchScore = Math.round(55 + (diffPct + 3.5) * 8.5);
    } else {
      chanceCategory = 'Low';
      chanceLabel = 'Low Chance (Reach Choice)';
      chanceColor = 'var(--danger-color)';
      chanceBg = 'var(--danger-bg)';
      matchScore = Math.max(12, Math.round(45 + diffPct * 5));
    }

    return {
      ...college,
      cutoffForCategory: cutoffPct,
      cutoffRankForCategory: cutoffRankVal,
      diffPct: parseFloat(diffPct.toFixed(1)),
      chanceCategory,
      chanceLabel,
      chanceColor,
      chanceBg,
      matchScore,
    };
  });

  // Apply Filters
  if (selectedStream && selectedStream !== 'all') {
    list = list.filter((c) => c.stream === selectedStream);
  }

  if (filterState && filterState !== 'all') {
    list = list.filter((c) => c.state === filterState);
  }

  if (filterChance && filterChance !== 'all') {
    list = list.filter((c) => c.chanceCategory.toLowerCase() === filterChance.toLowerCase());
  }

  if (searchKeyword.trim() !== '') {
    const kw = searchKeyword.toLowerCase();
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(kw) ||
        c.location.toLowerCase().includes(kw) ||
        c.state.toLowerCase().includes(kw) ||
        c.courses.some((crs) => crs.toLowerCase().includes(kw))
    );
  }

  // Sort by match score descending
  list.sort((a, b) => b.matchScore - a.matchScore);

  return {
    predictedRank: rankResult,
    colleges: list,
    totalCount: list.length,
    highCount: list.filter((c) => c.chanceCategory === 'High').length,
    mediumCount: list.filter((c) => c.chanceCategory === 'Medium').length,
    lowCount: list.filter((c) => c.chanceCategory === 'Low').length,
  };
}

/**
 * Income and Scholarship Eligibility Checker
 */
export function calculateScholarship(annualIncome, streamId, hosteller = true) {
  const income = parseFloat(annualIncome) || 0;
  const isEligibleIncome = income <= 800000; // <= 8 Lakhs per annum limit

  let maxAcademicFee = 125000; // Engineering / Architecture default
  let maintenanceAllowance = 100000; // ₹1 Lakh per year (₹10,000/mo x 10 months)

  if (streamId === 'general_degree') {
    maxAcademicFee = 30000;
  } else if (streamId === 'nursing_pharmacy') {
    maxAcademicFee = 100000;
  } else if (streamId === 'engineering' || streamId === 'architecture') {
    maxAcademicFee = 125000;
  }

  const totalMaxScholarship = isEligibleIncome ? maxAcademicFee + maintenanceAllowance : 0;

  return {
    isEligibleIncome,
    annualIncome: income,
    maxAcademicFee,
    maintenanceAllowance,
    totalMaxScholarship,
    monthlyMaintenance: 10000,
    installments: '10 Monthly Installments via Direct Benefit Transfer (DBT)',
    warnings: isEligibleIncome ? [] : ['Family annual income exceeds PMSSS maximum limit of ₹8.00 Lakhs per annum.'],
  };
}
