const profilesBySuite = new Map([
    ['ui', 'dev'],
    ['api', 'api'],
]);

function resolveSelection({ suite, profile } = {}) {
    if (!suite || !profile) {
        throw new Error('Specify both "suite" and "profile". Supported selections: ui/dev and api/api.');
    }

    const expectedProfile = profilesBySuite.get(suite);
    if (!expectedProfile) {
        throw new Error('Unknown suite. Choose "ui" or "api".');
    }

    if (![...profilesBySuite.values()].includes(profile)) {
        throw new Error('Unknown profile. Choose "dev" or "api".');
    }

    if (profile !== expectedProfile) {
        throw new Error(`Suite "${suite}" requires profile "${expectedProfile}".`);
    }

    return { suite, profile };
}

module.exports = { resolveSelection };
