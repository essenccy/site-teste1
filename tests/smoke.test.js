const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'assets/css/styles.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');

test('documento principal tem idioma, viewport e título', () => {
  assert.match(html, /<html lang="pt-BR">/);
  assert.match(html, /name="viewport"/);
  assert.match(html, /<title>Restaurante Paz/);
});

test('navegação aponta para seções existentes', () => {
  for (const id of ['conteudo', 'experiencia', 'espaco', 'visite', 'topo']) {
    if (id === 'conteudo') assert.match(html, /id="conteudo"/);
    else assert.match(html, new RegExp('id="' + id + '"'));
  }
});

test('links externos usam proteção para nova aba', () => {
  const links = html.match(/<a[^>]+target="_blank"[^>]*>/g) || [];
  assert.ok(links.length > 0);
  links.forEach(link => assert.match(link, /rel="noopener noreferrer"/));
});

test('fotos identificadas do restaurante e créditos estão presentes', () => {
  assert.match(html, /red7-Restaurante-Paz-design-2022-10\.jpg/);
  assert.match(html, /c621-Restaurante-e-Cafeteria-Paz-Santana-do-Livramento-interior\.jpg/);
  assert.match(html, /Restaurant Guru|Fonte das imagens/);
  assert.doesNotMatch(html, /images\.unsplash\.com/);
});

test('não publica preços ou contato não confirmado', () => {
  assert.doesNotMatch(html, /R\$\s?\d|wa\.me|api\.whatsapp/i);
});

test('recursos locais existem', () => {
  assert.ok(fs.existsSync(path.join(root, 'assets/css/styles.css')));
  assert.ok(fs.existsSync(path.join(root, 'assets/js/main.js')));
  assert.match(html, /assets\/css\/styles\.css/);
  assert.match(html, /assets\/js\/main\.js/);
});

test('menu mobile é acessível e há suporte a movimento reduzido', () => {
  assert.match(html, /aria-expanded="false"/);
  assert.match(js, /aria-expanded/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});
