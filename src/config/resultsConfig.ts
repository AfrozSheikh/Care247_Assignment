import type{ ResultsConfig } from '../types';

export const resultsConfig: ResultsConfig = {
  fields: [
    {
      key: 'name',
      label: 'Name',
      uiType: 'input',
      renderOrder: 1
    },
    {
      key: 'dateOfBirth',
      label: 'Date of Birth',
      uiType: 'input',
      renderOrder: 2
    },
    {
      key: 'primaryPhone',
      label: 'Primary Phone',
      uiType: 'input',
      renderOrder: 3
    },
    {
      key: 'primaryEmail',
      label: 'Primary Email',
      uiType: 'input',
      renderOrder: 4
    }
  ]
};