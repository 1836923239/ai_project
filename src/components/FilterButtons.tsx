import React from 'react';
import classnames from 'classnames';

interface FilterButtonsProps {
  activeFilter: 'all' | 'active' | 'completed';
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void;
  translations?: {
    all: string;
    active: string;
    completed: string;
  };
}

const FilterButtons: React.FC<FilterButtonsProps> = ({ activeFilter, onFilterChange, translations = { all: '全部', active: '未完成', completed: '已完成' } }) => {
  const filters = [
    { id: 'all', label: translations.all, icon: '📋' },
    { id: 'active', label: translations.active, icon: '⏳' },
    { id: 'completed', label: translations.completed, icon: '✅' }
  ];

  return (
    <div className="filter-buttons">
      {filters.map(filter => (
        <button
          key={filter.id}
          className={classnames('filter-btn', { active: activeFilter === filter.id })}
          onClick={() => onFilterChange(filter.id as 'all' | 'active' | 'completed')}
        >
          <span className="filter-icon">{filter.icon}</span>
          <span className="filter-label">{filter.label}</span>
          <div className="filter-indicator"></div>
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;