#!/usr/bin/env node

import { parseArgs } from 'node:util';

const helpText = `Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -f, --format <type>  output format
  -h, --help           display help for command`;

const options = {
  help: {
    type: 'boolean',
    short: 'h',
  },
  version: {
    type: 'boolean',
    short: 'V',
  },
  format: {
    type: 'string',
    short: 'f',
  },
};

const { values, positionals } = parseArgs({
  options,
  allowPositionals: true,
});

if (values.help) {
  console.log(helpText);
}

if (values.version) {
  console.log('1.0.0');
}

