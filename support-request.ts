export const supportEndpoint = '/api/support';

export const supportTopics = {
  setup: 'Installation or Zoom setup',
  gameplay: 'Gameplay or bug report',
  billing: 'Purchase or billing',
  privacy: 'Privacy or data request',
  security: 'Security report',
  general: 'Questions, feedback, or other',
};

export const supportLimits = {
  name: 100,
  email: 254,
  description: 3000,
};
