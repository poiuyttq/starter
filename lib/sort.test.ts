import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parsePostSort } from './sort';

test('принимает сортировку по дате', () => {
  assert.equal(parsePostSort('date'), 'date');
});

test('принимает сортировку по заголовку', () => {
  assert.equal(parsePostSort('title'), 'title');
});

test('неизвестная сортировка по умолчанию использует дату', () => {
  assert.equal(parsePostSort('title DESC; DROP TABLE posts'), 'date');
  assert.equal(parsePostSort(null), 'date');
});
