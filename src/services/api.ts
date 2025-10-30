import type  { Customer } from '../types';
/** API service functions for fetching and searching customer data */
const API_BASE_URL = 'http://localhost:3001';

export const customerApi = {
  async searchCustomers(filters: Record<string, string>): Promise<Customer[]> {
    try {
      // First, get all customers
      const allCustomers = await this.getAllCustomers();
      
      // If no filters, return all customers
      if (Object.values(filters).every(value => !value)) {
        return allCustomers;
      }

      // Filter customers based on search criteria (case-insensitive)
      const filteredCustomers = allCustomers.filter(customer => {
        return Object.entries(filters).every(([key, value]) => {
          if (!value) return true; // Skip empty filters
          
          const customerValue = customer[key as keyof Customer];
          
          // Handle different field types
          if (typeof customerValue === 'string') {
            return customerValue.toLowerCase().includes(value.toLowerCase());
          }
          
          return false;
        });
      });

      return filteredCustomers;
    } catch (error) {
      throw new Error('Failed to search customers');
    }
  },

  async getAllCustomers(): Promise<Customer[]> {
    const response = await fetch(`${API_BASE_URL}/customers`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch customers');
    }
    
    return response.json();
  }
};