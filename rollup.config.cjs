const { nodeResolve } = require('@rollup/plugin-node-resolve');

const input = 'src/index.js';

module.exports = [
  {
    input,
    output: {
      file: 'dist/index.js',
      format: 'es'
    },
    external: function(id) {
      return id.startsWith('bpmn-js/') ||
        id.startsWith('diagram-js/') ||
        id === 'tiny-svg';
    }
  },
  {
    input,
    output: {
      file: 'dist/sticky-lane-labels.js',
      format: 'iife',
      name: 'StickyLaneLabelsModule',
      exports: 'default'
    },
    plugins: [
      nodeResolve()
    ]
  }
];
