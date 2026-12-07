const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests/e2e',

    testMatch: '**/*.spec.cjs',

    fullyParallel: false,

    workers: 1,

    retries: 0,

    reporter: 'list',

    timeout: 30000,

    expect: {
        timeout: 5000
    },

    use: {
        browserName: 'chromium',
        headless: true,
        baseURL: 'http://localhost:4173',
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        video: 'off'
    },

    webServer: {
        command: 'pnpm run build && pnpm exec vite preview --port 4173 --strictPort',
        url: 'http://localhost:4173',
        reuseExistingServer: false,
        timeout: 180000
    }
});
