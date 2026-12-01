// Environment settings. Override with environment variables, e.g. BASE_URL=... npx playwright test
export const env = {
  baseURL: process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com',
  username: process.env.APP_USERNAME ?? 'Admin',
  password: process.env.APP_PASSWORD ?? 'admin123',
};
