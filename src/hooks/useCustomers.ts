import { useState, useEffect } from 'react';
import type{ Customer } from '../types';
import { customerApi } from '../services/api';

export const useCustomers = (filters: Record<string, string> = {}) => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchCustomers = async (searchFilters: Record<string, string> = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const hasActiveFilters = Object.values(searchFilters).some(value => value !== '');
      
      const data = hasActiveFilters 
        ? await customerApi.searchCustomers(searchFilters)
        : await customerApi.getAllCustomers();
      
      setCustomers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchCustomers(filters);
  }, []);

  return {
    customers,
    loading,
    error,
    searchCustomers
  };
};