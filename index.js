import fs from 'node:fs';
import path from 'node:path';
import parse from './src/parsers.js';

const getFullPath = (filepath) => path.resolve(process.cwd(), filepath);
const getExtension = (filepath) => path.extname(filepath).slice(1);

const getData = (filepath) => {
  const fullPath = getFullPath(filepath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  const format = getExtension(filepath);
  return parse(content, format);
};

const genDiff = (filepath1, filepath2) => {
  const data1 = getData(filepath1);
  const data2 = getData(filepath2);

  // Пока выводим распарсенные данные для проверки,
  // на следующем шаге заменим это на построение различий
  return JSON.stringify({ data1, data2 }, null, 2);
};

export default genDiff;

