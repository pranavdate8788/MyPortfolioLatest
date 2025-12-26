export const environment = {
  production: true,
  apiUrl: 'https://api.nanocv.com/api',
  appName: 'NanoCV',
  version: '1.0.0'
  ,
  // tawk.to property id for production (set this to your property id)
  tawk: {
    propertyId: ''
  }
  ,
  // Optional AI provider key for chat bot (set in CI/env during deploy to enable cloud LLM)
  ai: {
    apiKey: ''
  }
};