import { defineConfig, devices } from '@playwright/test';

const adresse = 'http://localhost:3100';

export default defineConfig({
  testDir: 'tests',
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: adresse,
    // Pour utiliser un navigateur déjà installé : NAVIGATEUR=/usr/bin/chromium npm test
    launchOptions: { executablePath: process.env.NAVIGATEUR }
  },
  projects: [
    { name: 'ordinateur', use: { ...devices['Desktop Chrome'] } },
    { name: 'telephone', use: { ...devices['Pixel 7'] } }
  ],
  webServer: { command: 'npm run build && npm run start -- -p 3100', url: adresse, timeout: 180_000 }
});
