/** Main search page component that coordinates form and results display */

import React, { useState } from 'react';
import { useCustomers } from '../../hooks/useCustomers';
import { searchConfig } from '../../config/searchConfig';
import { ConfigForm } from '../forms/ConfigForm';
import { SearchResults } from './SearchResults';

export const SearchPage: React.FC = () => {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const { customers, loading, error, searchCustomers } = useCustomers();

  const handleFieldChange = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    searchCustomers(filters);
  };

  const handleReset = () => {
    setFilters({});
    searchCustomers({});
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Customer Search
          </h1>
          <p className="text-gray-600">
            Search for customers using the filters below
          </p>
        </div>

        <ConfigForm
          config={searchConfig}
          values={filters}
          onChange={handleFieldChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
          loading={loading}
        />

        <SearchResults
          customers={customers}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  );
};