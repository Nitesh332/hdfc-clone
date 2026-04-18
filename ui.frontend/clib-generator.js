const path = require('path');
const { projectName, CLIENTLIB_DIR, COMP_DIR } = require('./project-config.js')

function createAssets(name, res, css, js) {

  const assets = {}

  const resources = {
    cwd: `clientlib-${name}`,
    files: ['**/*.*'],
    flatten: false,
    ignore: ['**/*.js', '**/*.css']
  }
  
  const cssObj = {
    cwd: `clientlib-${name}`,
    files: ['**/*.css'],
    flatten: false
  }
  
  const jsObj = {
    cwd: `clientlib-${name}`,
    files: ['**/*.js'],
    flatten: false
  }

  if (res) assets['resources'] = resources
  if (!css) assets['css'] = cssObj
  if (!js) assets['js'] = jsObj
  
  return assets;
}

function generateClibs (libsArr, libsBaseConfig, ...clObj) {

  clObj.forEach((cl) => {

    let libsBase;

    const module = cl.module || '';
    const clName = cl.name;

    if (cl.libsBaseConfig) libsBase = cl.libsBaseConfig
    else libsBase = libsBaseConfig

    let embed = cl.embed || []

    cl.components?.forEach((comp) => {

      const compName = comp.name || comp;

      const libsObj = {
        ...libsBase,
        name: `clientlib-${compName}`,
        categories: [`${module || projectName}.${compName}`],
        outputPath: path.join(COMP_DIR, module, clName, compName, 'clientlibs'),
        assets: createAssets(compName, comp.resources, comp.noCss, comp.noJs)
      }

      libsArr.push(libsObj)
      embed.push(libsObj.categories[0])
    })

    libsArr.push({
      ...libsBase,
      name: `clientlib-${clName}`,
      categories: [`${module || projectName}.${clName}`],
      outputPath: path.join(CLIENTLIB_DIR, module, `clientlib-${clName}`),
      embed: embed,
      dependencies: cl.dependencies ? cl.dependencies : [],
      assets: createAssets(clName, cl.resources, cl.noCss, cl.noJs)
    })
  })
}

module.exports = { projectName, generateClibs, CLIENTLIB_DIR }