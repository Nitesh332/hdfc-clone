const path = require('path');

const projectName = 'hdfcbankpws' // Replace this with your project's name

const COMP_DIR = path.join(
  __dirname,
  '..',
  'ui.apps',
  'src',
  'main',
  'content',
  'jcr_root',
  'apps',
  projectName,
  'components'
)

const CLIENTLIB_DIR = path.join(
  __dirname,
  '..',
  'ui.apps',
  'src',
  'main',
  'content',
  'jcr_root',
  'apps',
  projectName,
  'clientlibs'
);

module.exports = { projectName, CLIENTLIB_DIR, COMP_DIR }