import React from 'react';

function TaskFilter({ currentFilter, onFilterChange }) {
  const filters = ['all', 'pending', 'completed'];

  return (
    <div className="task-filter">
      {filters.map(function (filter) {
        return (
          <button
            key={filter}
            className={'filter-btn' + (currentFilter === filter ? ' active' : '')}
            onClick={function () { onFilterChange(filter); }}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        );
      })}
    </div>
  );
}

export default TaskFilter;
