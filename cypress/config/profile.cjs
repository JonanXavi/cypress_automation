const { URL } = require('node:url');

function readRequired(values, key, profile) {
    const value = values[key];
    if (typeof value !== 'string' || !value.trim()) {
        throw new Error(`Profile "${profile}" requires ${key}.`);
    }

    return value;
}

function resolveProfileSettings({ suite, profile }, values = {}) {
    const baseUrl = readRequired(values, 'BASE_URL', profile).trim();
    if (!/^https?:\/\//i.test(baseUrl) || !URL.canParse(baseUrl)) {
        throw new Error(`Profile "${profile}" requires BASE_URL to be a valid absolute HTTP or HTTPS URL.`);
    }

    const credentialPrefix = suite.toUpperCase();
    const username = readRequired(values, `${credentialPrefix}_USER`, profile);
    const password = readRequired(values, `${credentialPrefix}_PASSWORD`, profile);

    return { baseUrl, username, password };
}

module.exports = { resolveProfileSettings };
