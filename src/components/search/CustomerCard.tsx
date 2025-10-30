import React from 'react';
// import { Customer } from '../../types';
import type { Customer } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
/** Displays individual customer information in card format */
interface CustomerCardProps {
  customer: Customer;
}

export const CustomerCard: React.FC<CustomerCardProps> = ({ customer }) => {
  const primaryPhone = customer.phones.find(phone => phone.isPrimary);
  const primaryEmail = customer.emails.find(email => email.isPrimary);
  const primaryAddress = customer.addresses.find(addr => addr.type === 'Home');

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">
          {customer.firstName} {customer.lastName}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Date of Birth:</span>
          <span>{new Date(customer.dateOfBirth).toLocaleDateString()}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Marital Status:</span>
          <span>{customer.maritalStatus}</span>
        </div>
        
        {primaryPhone && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Primary Phone:</span>
            <span>{primaryPhone.number} ({primaryPhone.type})</span>
          </div>
        )}
        
        {primaryEmail && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Primary Email:</span>
            <span>{primaryEmail.address}</span>
          </div>
        )}
        
        {primaryAddress && (
          <div className="text-sm">
            <div className="text-gray-600 mb-1">Address:</div>
            <div className="text-right">
              <div>{primaryAddress.street}</div>
              <div>{primaryAddress.city}, {primaryAddress.state} {primaryAddress.zipCode}</div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};