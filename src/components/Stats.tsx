import React from 'react';

interface StatsProps {
  total: number;
  completed: number;
  active: number;
  translations?: {
    total: string;
    completedText: string;
    activeText: string;
  };
}

const Stats: React.FC<StatsProps> = ({ total, completed, active, translations = { total: '总计', completedText: '已完成', activeText: '未完成' } }) => {
  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="stats-container">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon total">📊</div>
          <div className="stat-info">
            <div className="stat-label">{translations.total}</div>
            <div className="stat-value">{total}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon completed">✅</div>
          <div className="stat-info">
            <div className="stat-label">{translations.completedText}</div>
            <div className="stat-value">{completed}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon active">⏳</div>
          <div className="stat-info">
            <div className="stat-label">{translations.activeText}</div>
            <div className="stat-value">{active}</div>
          </div>
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${completionPercentage}%` }}></div>
        <div className="progress-text">{completionPercentage}%</div>
      </div>
    </div>
  );
};

export default Stats;