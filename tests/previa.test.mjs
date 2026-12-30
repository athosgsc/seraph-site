import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const ler = (caminho) => readFileSync(caminho, 'utf8');

test('SR-005: a prévia na Vercel responde com noindex em todos os endereços', () => {
  const config = JSON.parse(ler('vercel.json'));
  const regra = config.headers.find((item) => item.source === '/(.*)');
  assert.ok(regra, 'falta a regra para todos os endereços');
  assert.deepEqual(
    regra.headers.find((h) => h.key === 'X-Robots-Tag'),
    { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
  );
});

test('SR-005: o build que vai para produção não leva noindex', () => {
  assert.doesNotMatch(ler('dist/index.html'), /noindex/i);
  for (const arquivo of ['dist/robots.txt', 'dist/.htaccess']) {
    if (existsSync(arquivo)) assert.doesNotMatch(ler(arquivo), /noindex|Disallow: \//i);
  }
});

test('SR-006: domínio, WhatsApp e e-mail são marcadores em um único arquivo', () => {
  const site = JSON.parse(ler('src/config/site.json'));
  assert.deepEqual(Object.keys(site).sort(), ['dominio', 'email', 'whatsapp']);
  assert.match(site.dominio, /^https:\/\/[a-z-]+\.example$/);
  assert.match(site.email, /@[a-z-]+\.example$/);
  assert.equal(site.whatsapp, 'a-confirmar');
  assert.match(ler('astro.config.mjs'), /site: site\.dominio/);
});

test('SR-006: nenhum outro arquivo do código repete domínio, WhatsApp ou e-mail', () => {
  const arquivos = readdirSync('src', { recursive: true, withFileTypes: true })
    .filter((item) => item.isFile())
    .map((item) => `${item.parentPath}/${item.name}`)
    .filter((caminho) => !caminho.endsWith('config/site.json'));
  for (const arquivo of arquivos) {
    assert.doesNotMatch(ler(arquivo), /\.example|wa\.me|mailto:[^{]|\b55\d{10,11}\b/, arquivo);
  }
});
