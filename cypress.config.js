const { defineConfig } = require('cypress');
const fs = require('node:fs');
const { allureCypress } = require('allure-cypress/reporter');
const dotenv = require('dotenv');
const path = require('node:path');
const { release, platform, version } = require('node:os');
const { resolveSelection } = require('./cypress/config/selection.cjs');
const { resolveProfileSettings } = require('./cypress/config/profile.cjs');
const { createApiTasks } = require('./cypress/config/api-auth.cjs');

module.exports = defineConfig({
    pageLoadTimeout: 60 * 1000,
    defaultCommandTimeout: 60 * 1000,
    requestTimeout: 60 * 1000,
    responseTimeout: 60 * 1000,
    video: true,
    videoCompression: 32,
    screenshotOnRunFailure: true,
    retries: { runMode: 1, openMode: 1 },
    expose: {
        // The API plugin falls back to Cypress.env() when these options are absent.
        hideCredentials: false,
        requestMode: false,
        snapshotOnly: false,
    },
    e2e: {
        setupNodeEvents(on, config) {
            const selection = resolveSelection(config.env);
            const envPath = path.resolve(__dirname, `.env.${selection.profile}`);
            const profileValues = fs.existsSync(envPath) ? dotenv.parse(fs.readFileSync(envPath)) : process.env;
            const { baseUrl, username, password } = resolveProfileSettings(selection, profileValues);

            const registerAllureEvent = (event, handler) => {
                if (event !== 'after:spec') on(event, handler);
            };
            const allureReporter = allureCypress(registerAllureEvent, config, {
                resultsDir: 'allure-results',
                environmentInfo: {
                    os_platform: platform(),
                    os_release: release(),
                    os_version: version(),
                    node_version: process.version,
                },
            });

            on('after:spec', (spec, results) => {
                const video = results?.video;
                const removeVideo = video && !results.tests.some((test) => test.attempts.some((attempt) => attempt.state === 'failed'));

                allureReporter.onAfterSpec(spec, removeVideo ? { ...results, video: undefined } : results);

                if (removeVideo && fs.existsSync(video)) {
                    fs.unlinkSync(video);
                }
            });

            if (selection.suite === 'api') {
                on('task', createApiTasks({ baseUrl, username, password }));
            }

            config.env = {
                ...config.env,
                BASE_URL: baseUrl,
                TYPE: selection.suite,
                ...(selection.suite === 'ui' && { USER: username, PASSWORD: password }),
            };

            config.baseUrl = baseUrl;
            config.specPattern = `cypress/e2e/${selection.suite}_automation/**/*.cy.{js,ts}`;

            return config;
        },
        watchForFileChanges: false,
    },
});
