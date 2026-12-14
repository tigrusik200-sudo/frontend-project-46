#!/usr/bin/env node

import { parseArgs } from 'node:util';

const helpText = `Usage: gendiff [options]

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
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
};

const { values } = parseArgs({ options, strict: false });

if (values.help) {
  console.log(helpText);
}

if (values.version) {
  console.log('1.0.0');
}
