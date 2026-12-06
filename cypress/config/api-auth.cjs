const { randomUUID } = require('node:crypto');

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

function createApiTasks(settings) {
    let session;

    return {
        async authenticateApi() {
            const token = await authenticateApi(settings);
            session = { id: randomUUID(), token };
            return session.id;
        },
        async requestAuthenticatedBooking({ method, bookingId, body, authToken }) {
            if (!session || authToken !== session.id) {
                throw new Error('Booking API session is not authenticated.');
            }

            const { token } = session;
            const response = await globalThis
                .fetch(`${settings.baseUrl.replace(/\/$/, '')}/booking/${bookingId}`, {
                    method,
                    headers: { Cookie: `token=${token}`, ...(body && { 'Content-Type': 'application/json' }) },
                    body: JSON.stringify(body),
                })
                .catch(() => {
                    throw new Error(`${method} booking request failed.`);
                });

            const redactToken = (text) => text.replaceAll(token, '[redacted]');
            const result = { status: response.status, statusText: redactToken(response.statusText) };
            if (method === 'PATCH' && response.ok) {
                try {
                    result.body = JSON.parse(redactToken(await response.text()));
                } catch {
                    throw new Error('PATCH booking returned an invalid response.');
                }
            }
            return result;
        },
    };
}

module.exports = { createApiTasks };
