// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const template = readFileSync(new URL('../src/views/oauth_callback.jet', import.meta.url), 'utf8');
const scripts = [...template.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length, 1);
const script = scripts[0][1];

async function runCallback(fetch, search = '?code=code&state=state-token-123') {
    const elements = new Map();
    for (const id of ['loading-state', 'success-state', 'error-state', 'error-message', 'dot1', 'dot2', 'dot3']) {
        const classes = new Set();
        elements.set(id, {
            textContent: '',
            classList: {
                add: (...names) => names.forEach(name => classes.add(name)),
                remove: (...names) => names.forEach(name => classes.delete(name)),
                contains: name => classes.has(name)
            }
        });
    }
    const messages = [];
    const storage = new Map();
    await runInNewContext(`${script}\nprocessCallback();`, {
        URLSearchParams,
        fetch,
        setTimeout: callback => callback(),
        window: {
            location: { search },
            opener: { postMessage: (message, target) => messages.push({ message: JSON.parse(JSON.stringify(message)), target }) },
            addEventListener() {}
        },
        document: {
            getElementById: id => elements.get(id),
            querySelectorAll: selector => (selector === '.state'
                ? ['loading-state', 'success-state', 'error-state']
                : ['dot1', 'dot2', 'dot3']).map(id => elements.get(id))
        },
        localStorage: { setItem: (key, value) => storage.set(key, JSON.parse(value)) }
    });
    return { elements, messages, storage };
}

function jsonResponse(status, body) {
    return async () => ({ ok: status >= 200 && status < 300, json: async () => body });
}

for (const [status, error, restartRequired] of [
    [404, 'OAuth session not found or expired', true],
    [500, 'OAuth session timeout', true],
    [400, 'Failed to exchange authorization code for token: invalid_grant', false],
    [200, 'OAuth authentication failed', false]
]) {
    test(`shows the JSON error for status ${status} and preserves error messages`, async () => {
        const { elements, messages, storage } = await runCallback(jsonResponse(status, { success: false, error }));
        assert.equal(elements.get('error-message').textContent,
            restartRequired ? `${error}. Start the connection again from the app.` : error);
        assert.equal(elements.get('error-state').classList.contains('active'), true);
        assert.deepEqual(messages, [{
            message: { type: 'oauth_result', success: false, error, state_token: 'state-token-123' },
            target: '*'
        }]);
        assert.deepEqual(storage.get('oauth_result_state-token-123'), { success: false, error });
    });
}

test('reports a refused authorization and shows the reason from the app', async () => {
    const sent = [];
    const reason = 'An administrator of your organization must allow this app once.';
    const { elements, messages } = await runCallback(async (url, request) => {
        sent.push([url, JSON.parse(request.body)]);
        return { ok: false, json: async () => ({ success: false, error: reason }) };
    }, '?error=access_denied&error_description=FIX65001%3A+not+allowed&state=state-token-123');
    assert.deepEqual(sent, [['/api/public/oauth/callback', {
        code: '', state: 'state-token-123', error: 'access_denied', error_description: 'FIX65001: not allowed', provider: 'oauth'
    }]]);
    assert.equal(elements.get('error-message').textContent, reason);
    assert.equal(messages[0].message.error, reason);
});

test('shows markup in a reason as text', async () => {
    const markup = '<img src=x onerror=alert(1)>';
    const { elements } = await runCallback(jsonResponse(200, { success: false, error: markup }),
        `?error=${encodeURIComponent(markup)}&state=state-token-123`);
    const shown = elements.get('error-message');
    assert.equal(shown.textContent, markup);
    assert.equal(Object.hasOwn(shown, 'innerHTML'), false);
});

test('shows Authorization was denied for a refusal without a session', async () => {
    const { elements } = await runCallback(async () => assert.fail('no request without a state'), '?error=access_denied');
    assert.equal(elements.get('error-message').textContent, 'Authorization was denied');
});

test('shows Network error when the request fails', async () => {
    const { elements } = await runCallback(async () => { throw new TypeError('fetch failed'); });
    assert.equal(elements.get('error-message').textContent, 'Network error');
});

test('shows Network error when the body is not JSON', async () => {
    const { elements } = await runCallback(async () => ({
        ok: false,
        json: async () => { throw new SyntaxError('Unexpected token'); }
    }));
    assert.equal(elements.get('error-message').textContent, 'Network error');
});

test('shows Authorization failed for JSON without an error on a failed response', async () => {
    const { elements } = await runCallback(jsonResponse(500, { success: true }));
    assert.equal(elements.get('error-message').textContent, 'Authorization failed');
    assert.equal(elements.get('success-state').classList.contains('active'), false);
});

test('preserves the success state and messages', async () => {
    const { elements, messages, storage } = await runCallback(jsonResponse(200, { success: true }));
    assert.equal(elements.get('success-state').classList.contains('active'), true);
    assert.deepEqual(messages, [{
        message: { type: 'oauth_result', success: true, state_token: 'state-token-123' },
        target: '*'
    }]);
    assert.deepEqual(storage.get('oauth_result_state-token-123'), { success: true });
});

test('forwards extra callback query params like realmId without duplicating protocol or secret params', async () => {
    const sent = [];
    const { elements } = await runCallback(async (url, request) => {
        sent.push([url, JSON.parse(request.body)]);
        return { ok: true, json: async () => ({ success: true }) };
    }, '?code=auth-code&state=state-token-123&realmId=1234567890&access_token=secret&session_state=sess-1&error_uri=https://example.test');
    assert.equal(elements.get('success-state').classList.contains('active'), true);
    assert.deepEqual(sent, [['/api/public/oauth/callback', {
        code: 'auth-code',
        state: 'state-token-123',
        provider: 'oauth',
        callback_params: { realmId: '1234567890' }
    }]]);
});

test('rejects duplicate non-reserved callback query params without sending a request', async () => {
    for (const search of [
        '?code=auth-code&state=state-token-123&realmId=111&realmId=222',
        '?code=auth-code&state=state-token-123&realmId=&realmId=222'
    ]) {
        const { elements } = await runCallback(
            async () => assert.fail('must not POST duplicate callback params'),
            search
        );
        assert.equal(elements.get('error-state').classList.contains('active'), true);
        assert.equal(elements.get('error-message').textContent, 'Duplicate callback query parameter');
    }
});

test('preserves empty extra callback params and enforces client-side key/count/value bounds', async () => {
    const sent = [];
    await runCallback(async (url, request) => {
        sent.push([url, JSON.parse(request.body)]);
        return { ok: false, json: async () => ({ success: false, error: 'empty rejected' }) };
    }, `?code=auth-code&state=state-token-123&realmId=&long=${'x'.repeat(600)}`);
    assert.equal(sent.length, 1);
    assert.equal(sent[0][1].callback_params.realmId, '');
    assert.equal(sent[0][1].callback_params.long.length, 513);

    // > 64 extra params fails closed client-side.
    const many = Array.from({ length: 65 }, (_, i) => `k${i}=v${i}`).join('&');
    const { elements: manyEl } = await runCallback(
        async () => assert.fail('must not POST > 64 extra params'),
        `?code=auth-code&state=state-token-123&${many}`
    );
    assert.equal(manyEl.get('error-message').textContent, 'Too many callback parameters');

    // > 128-char key fails closed client-side.
    const { elements: keyEl } = await runCallback(
        async () => assert.fail('must not POST oversized param name'),
        `?code=auth-code&state=state-token-123&${'k'.repeat(129)}=v`
    );
    assert.equal(keyEl.get('error-message').textContent, 'Invalid callback parameter name');
});
