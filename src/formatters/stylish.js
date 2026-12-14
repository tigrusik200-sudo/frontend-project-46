const indentSize = 4;
const leftShift = 2;

const getIndent = (depth) => ' '.repeat(depth * indentSize - leftShift);
const getBracketIndent = (depth) => ' '.repeat((depth - 1) * indentSize);

const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);

const stringify = (value, depth) => {
  if (!isObject(value)) {
    return String(value);
  }

  const lines = Object.entries(value).map(([key, val]) => {
    const indent = ' '.repeat(depth * indentSize);
    return `${indent}${key}: ${stringify(val, depth + 1)}`;
  });

  return `{\n${lines.join('\n')}\n${getBracketIndent(depth)}}`;
};

const formatStylish = (tree) => {
  const iter = (nodes, depth) => {
    const lines = nodes.map((node) => {
      const indent = getIndent(depth);

      switch (node.type) {
        case 'added':
          return `${indent}+ ${node.key}: ${stringify(node.value, depth + 1)}`;
        case 'deleted':
          return `${indent}- ${node.key}: ${stringify(node.value, depth + 1)}`;
        case 'unchanged':
          return `${indent}  ${node.key}: ${stringify(node.value, depth + 1)}`;
        case 'changed':
          return [
            `${indent}- ${node.key}: ${stringify(node.oldValue, depth + 1)}`,
            `${indent}+ ${node.key}: ${stringify(node.newValue, depth + 1)}`,
          ].join('\n');
        case 'nested':
          return `${indent}  ${node.key}: {\n${iter(node.children, depth + 1)}\n${getBracketIndent(depth + 1)}}`;
        default:
          throw new Error(`Unknown node type: '${node.type}'!`);
      }
    });

    return lines.join('\n');
  };

  return `{\n${iter(tree, 1)}\n}`;
};

export default formatStylish;
