import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

for (const page of ['dist/index.html', 'dist/reviews/index.html']) {
    const html = readFileSync(page, 'utf8');
    const policy = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/);
    assert.ok(policy, page + ': missing security policy');
    assert.ok(html.indexOf(policy[0]) < html.indexOf('<script'), page + ': policy must precede scripts');
    for (const directive of ["default-src 'none'", "script-src 'self'", "style-src 'self'",
        "connect-src 'self'", "base-uri 'none'", "form-action 'none'", "object-src 'none'"]) {
        assert.ok(policy[1].split('; ').includes(directive), page + ': missing ' + directive);
    }
    assert.doesNotMatch(policy[1], /unsafe-inline|unsafe-eval/);
    assert.match(html, /name="referrer" content="no-referrer"/);
    for (const script of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
        assert.equal(script[2].trim(), '', page + ': inline script');
        const src = script[1].match(/\bsrc="([^"]+)"/)?.[1];
        assert.ok(src?.startsWith('./') || src?.startsWith('../'), page + ': nonlocal script');
        assert.ok(resolve(dirname(page), src).startsWith(resolve('dist') + '/'), page + ': script outside dist');
        readFileSync(resolve(dirname(page), src));
    }
}

const files = readdirSync('dist', { recursive: true });
assert.ok(!files.some(file => /(?:^|\/)(?:\.env[^/]*|\.git|node_modules|[^/]+\.map)$/.test(file)), 'Private/build source files in dist');

const reviews = JSON.parse(readFileSync('dist/reviews.json', 'utf8'));
assert.ok(Array.isArray(reviews));
const keys = reviews.map(review => {
    assert.ok(review && typeof review === 'object' && !Array.isArray(review));
    assert.deepEqual(Object.keys(review).sort(), ['message', 'name', 'relationship']);
    assert.ok(Object.values(review).every(value => typeof value === 'string' && value.trim()));
    return JSON.stringify([review.name, review.relationship, review.message]);
});
assert.equal(new Set(keys).size, keys.length, 'Duplicate published reviews');
console.log('Both pages, public assets and published reviews passed security checks.');
