import test from 'node:test';
import assert from 'node:assert/strict';
import { searchCatalogueItems } from '../lib/catalogueSearch.mjs';

const catalogue = [
  { name: 'N75500 Series', model: 'NGI N75500', aliases: 'N75500 regenerative grid simulator AC power source power amplifier', category: 'Power electronics', type: 'Regenerative grid simulator' },
  { name: 'Battery simulators', model: 'NGI', aliases: 'battery simulator battery test', category: 'Power electronics', type: 'Battery test equipment' },
  { name: 'Temperature & humidity chambers', model: 'Sanwood', aliases: 'temperature humidity chamber', category: 'Environmental', type: 'Environmental chamber' },
];

test('finds N75500 by verified model and alias', () => {
  assert.equal(searchCatalogueItems(catalogue, 'N75500').length, 1);
  assert.equal(searchCatalogueItems(catalogue, 'regenerative grid simulator')[0].model, 'NGI N75500');
  assert.equal(searchCatalogueItems(catalogue, 'power amplifier')[0].name, 'N75500 Series');
});
test('finds ordinary product names', () => {
  assert.equal(searchCatalogueItems(catalogue, 'battery simulators')[0].name, 'Battery simulators');
});
test('search is case-insensitive and trims whitespace', () => {
  assert.equal(searchCatalogueItems(catalogue, '  n75500  ').length, 1);
});
test('returns no results for an unknown term', () => {
  assert.deepEqual(searchCatalogueItems(catalogue, 'not-a-real-model'), []);
});
test('category filter combines with search', () => {
  assert.equal(searchCatalogueItems(catalogue, 'simulator', 'Environmental').length, 0);
  assert.equal(searchCatalogueItems(catalogue, 'chamber', 'Environmental').length, 1);
});
