// Tests de buildMailto (src/lib/mailto.ts). Lancer : npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildMailto } from '../src/lib/mailto.ts';

const fields = { name: 'Aïcha Mint Sidi', email: 'aicha@example.com', phone: '', message: 'Bonjour,\nBesoin d’un site & d’une app #1.' };

test('le destinataire est placé tel quel, sujet et corps sont encodés', () => {
  const url = buildMailto('contact@example.com', 'Message depuis le site', fields);
  assert.match(url, /^mailto:contact@example\.com\?subject=Message%20depuis%20le%20site&body=/);
});

test('le corps conserve les retours à la ligne (CRLF) et encode & et #', () => {
  const url = buildMailto('contact@example.com', 's', fields);
  const body = new URL(url).searchParams.get('body');
  assert.equal(body, 'Bonjour,\r\nBesoin d’un site & d’une app #1.\r\n\r\nAïcha Mint Sidi\r\naicha@example.com');
  assert.ok(!url.includes('&d’une'), 'le & du message ne doit pas couper le paramètre body');
  assert.ok(!url.includes('#1'), 'le # du message doit être encodé');
});

test('un téléphone vide n’ajoute aucune ligne vide ni « undefined »', () => {
  const body = new URL(buildMailto('a@b.co', 's', fields)).searchParams.get('body');
  assert.ok(!body.endsWith('\r\n'));
  assert.ok(!body.includes('undefined'));
});

test('le téléphone renseigné est ajouté en dernière ligne', () => {
  const body = new URL(buildMailto('a@b.co', 's', { ...fields, phone: '+1 555 0100' })).searchParams.get('body');
  assert.ok(body.endsWith('\r\n+1 555 0100'));
});

test('le texte arabe est encodé en UTF-8 et restitué à l’identique', () => {
  const url = buildMailto('a@b.co', 'رسالة من موقع روافد', { ...fields, message: 'نريد نظاماً للمخزون' });
  const params = new URL(url).searchParams;
  assert.equal(params.get('subject'), 'رسالة من موقع روافد');
  assert.ok(params.get('body').startsWith('نريد نظاماً للمخزون'));
});

test('les espaces autour des champs sont retirés', () => {
  const body = new URL(buildMailto('a@b.co', 's', { name: '  Ali  ', email: ' ali@x.co ', phone: '', message: '  Salut  ' })).searchParams.get('body');
  assert.equal(body, 'Salut\r\n\r\nAli\r\nali@x.co');
});
