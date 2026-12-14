import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from 'vitest';
import genDiff from '../index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);

const readFile = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8').trim();

// Сам тест:
test('flat json diff', () => {
  const file1 = getFixturePath('file1.json');
  const file2 = getFixturePath('file2.json');
  const expected = readFile('expected_stylish.txt');

  expect(genDiff(file1, file2)).toEqual(expected);
});
