async function authenticateApi({ baseUrl, username, password }) {
    let response;
    try {
        response = await globalThis.fetch(`${baseUrl.replace(/\/$/, '')}/auth`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        });
    } catch {
        throw new Error('Could not reach the API authentication endpoint.');
    }

    if (response.status !== 200) {
        throw new Error(`API authentication failed (HTTP ${response.status}).`);
    }

    const body = await response.json().catch(() => undefined);
    if (typeof body?.token !== 'string' || !body.token.trim()) {
        throw new Error('API authentication did not return a usable token.');
    }

    return body.token;
}

module.exports = { authenticateApi };
