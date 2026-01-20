import React from 'react';
import { GENDERS } from '../constants';
import './SearchAndFilter.css';

interface SearchAndFilterProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  genderFilter: string;
  onGenderFilterChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
}

const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  searchTerm,
  onSearchChange,
  genderFilter,
  onGenderFilterChange,
  statusFilter,
  onStatusFilterChange,
}) => {
  const handleReset = () => {
    onSearchChange('');
    onGenderFilterChange('');
    onStatusFilterChange('');
  };

  return (
    <div className="search-filter-section">
      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search by name..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="filters">
        <select
          value={genderFilter}
          onChange={(e) => onGenderFilterChange(e.target.value)}
          className="filter-select"
        >
          <option value="">All Genders</option>
          {GENDERS.map((gender) => (
            <option key={gender} value={gender}>
              {gender}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          className="filter-select"
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        {(searchTerm || genderFilter || statusFilter) && (
          <button onClick={handleReset} className="reset-button">
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchAndFilter;
