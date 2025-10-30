import type{ SearchConfig } from '../types';

export const searchConfig: SearchConfig = {
  fields: {
    firstName: {
      key: 'firstName',
      uiType: 'input',
      label: 'First Name',
      type: 'text',
      renderOrder: 1,
      placeholder: 'Enter first name'
    },
    lastName: {
      key: 'lastName',
      uiType: 'input',
      label: 'Last Name',
      type: 'text',
      renderOrder: 2,
      placeholder: 'Enter last name'
    },
    dateOfBirth: {
      key: 'dateOfBirth',
      uiType: 'date',
      label: 'Date of Birth',
      renderOrder: 3,
      placeholder: 'Select date of birth'
    }
  }
};