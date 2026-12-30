import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const ler = (caminho) => readFileSync(caminho, 'utf8');
const ignorado = (caminho) => {
  try {
    execFileSync('git', ['check-ignore', '-q', caminho]);
    return true;
  } catch {
    return false;
  }
};

test('SR-001: documentos base existem', () => {
  for (const arquivo of ['CLAUDE.md', 'BACKLOG.md', 'docs/decisoes.md', '.gitignore']) {
    assert.ok(existsSync(arquivo), `falta ${arquivo}`);
  }
});

test('SR-001: .gitignore bloqueia arquivos .env', () => {
  for (const arquivo of ['.env', '.env.local', '.env.production']) {
    assert.ok(ignorado(arquivo), `${arquivo} não está ignorado`);
  }
});

test('SR-002: o CLAUDE.md traz os comandos e o lockfile existe', () => {
  const guia = ler('CLAUDE.md');
  for (const comando of ['npm ci', 'npm run build', 'npm run lint', 'npm test']) {
    assert.ok(guia.includes(comando), `falta o comando ${comando}`);
  }
  assert.ok(existsSync('package-lock.json'));
});

test('SR-003: a página inicial provisória é gerada em pt-BR com um único h1, sem ponto final', () => {
  const html = ler('dist/index.html');
  assert.match(html, /<html lang="pt-BR"/);
  assert.match(html, /name="viewport"/);
  const titulos = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
  assert.equal(titulos.length, 1);
  assert.doesNotMatch(titulos[0][1].trim(), /\.$/);
});

test('SR-003: o ícone declarado existe no build, sem 404 no console', () => {
  const icone = ler('dist/index.html').match(/rel="icon" href="\/([^"]+)"/)?.[1];
  assert.ok(icone, 'página sem ícone declarado');
  assert.ok(existsSync(`dist/${icone}`));
});
