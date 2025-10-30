import React from 'react';

/** Renders complete search form dynamically based on configuration */
import type { SearchConfig } from '../../types';
import { FormField } from './FormField';
import { Button } from '../ui/Button';

interface ConfigFormProps {
  config: SearchConfig;
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onReset: () => void;
  loading?: boolean;
}

export const ConfigForm: React.FC<ConfigFormProps> = ({
  config,
  values,
  onChange,
  onSubmit,
  onReset,
  loading = false
}) => {
  const sortedFields = Object.values(config.fields).sort((a, b) => a.renderOrder - b.renderOrder);

  return (
    <form onSubmit={onSubmit} className="space-y-6 p-6 border rounded-lg bg-white">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sortedFields.map((field) => (
          <FormField
            key={field.key}
            config={field}
            value={values[field.key] || ''}
            onChange={(value) => onChange(field.key, value)}
          />
        ))}
      </div>
      
      <div className="flex gap-3 pt-4">
        <Button 
          type="submit" 
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          {loading ? 'Searching...' : 'Search Customers'}
        </Button>
        
        <Button 
          type="button" 
          variant="outline" 
          onClick={onReset}
          disabled={loading}
        >
          Reset
        </Button>
      </div>
    </form>
  );
};