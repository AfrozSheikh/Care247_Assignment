import React from 'react';
/** Renders individual form fields based on configuration type (input, select, date) */
import  type { FieldConfig } from '../../types';
import { Input } from '../ui/Input';

interface FormFieldProps {
  config: FieldConfig;
  value: string;
  onChange: (value: string) => void;
}

export const FormField: React.FC<FormFieldProps> = ({ config, value, onChange }) => {
  const renderField = () => {
    switch (config.uiType) {
      case 'input':
        return (
          <Input
            type={config.type || 'text'}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={config.placeholder}
            className="w-full"
          />
        );
      
      case 'date':
        return (
          <Input
            type="date"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={config.placeholder}
            className="w-full"
          />
        );
      
      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <option value="">Select {config.label}</option>
            {config.options?.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium leading-none">
        {config.label}
      </label>
      {renderField()}
    </div>
  );
};