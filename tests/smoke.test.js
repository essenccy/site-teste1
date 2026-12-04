const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'assets/css/styles.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');

test('documento principal tem idioma, viewport, título e descrição', () => {
  assert.match(html, /<html lang="pt-BR">/);
  assert.match(html, /name="viewport"/);
  assert.match(html, /<title>Restaurante Paz/);
  assert.match(html, /name="description"/);
});

test('navegação aponta para seções existentes', () => {
  for (const id of ['conteudo', 'essencia', 'galeria', 'cardapio', 'topo']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
});

test('links externos usam proteção para nova aba', () => {
  const externalLinks = html.match(/<a[^>]+target="_blank"[^>]*>/g) || [];
  assert.ok(externalLinks.length > 0);
  externalLinks.forEach(link => assert.match(link, /rel="noopener noreferrer"/));
});

test('fotografias do Restaurante Paz têm texto alternativo e crédito de origem', () => {
  assert.match(html, /img02\.restaurantguru\.com\/c621-Restaurante-e-Cafeteria-Paz-Santana-do-Livramento-interior\.jpg/);
  assert.match(html, /img\.restaurantguru\.com\/r68b-Restaurante-Paz-design\.jpg/);
  assert.match(html, /Fotos: Restaurant Guru/);
  assert.match(html, /restaurantguru\.com\.br\/Restaurante-Paz-Santana-do-Livramento/);
  assert.match(html, /alt="Salão interno e buffet do Restaurante Paz"/);
});

test('não publica telefone, endereço, preço ou WhatsApp não confirmados', () => {
  assert.doesNotMatch(html, /wa\.me|api\.whatsapp|tel:|Rua Silveira|R\$\s?\d/i);
});

test('recursos locais referenciados existem', () => {
  assert.ok(fs.existsSync(path.join(root, 'assets/css/styles.css')));
  assert.ok(fs.existsSync(path.join(root, 'assets/js/main.js')));
  assert.match(html, /assets\/css\/styles\.css/);
  assert.match(html, /assets\/js\/main\.js/);
});

test('menu mobile e movimento reduzido têm tratamento acessível', () => {
  assert.match(html, /aria-expanded="false"/);
  assert.match(js, /prefers-reduced-motion/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});