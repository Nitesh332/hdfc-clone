/*~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
 ~ Copyright 2020 Adobe Systems Incorporated
 ~
 ~ Licensed under the Apache License, Version 2.0 (the "License");
 ~ you may not use this file except in compliance with the License.
 ~ You may obtain a copy of the License at
 ~
 ~     http://www.apache.org/licenses/LICENSE-2.0
 ~
 ~ Unless required by applicable law or agreed to in writing, software
 ~ distributed under the License is distributed on an "AS IS" BASIS,
 ~ WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 ~ See the License for the specific language governing permissions and
 ~ limitations under the License.
 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~*/

const path = require('path');

const BUILD_DIR = path.join(__dirname, 'dist');
const CLIENTLIB_DIR = path.join(
  __dirname,
  '..',
  'ui.apps',
  'src',
  'main',
  'content',
  'jcr_root',
  'apps',
  'housingdevelopmentfinancecorp',
  'clientlibs'
);

const COMP_DIR = path.join(
  __dirname,
  '..',
  'ui.apps',
  'src',
  'main',
  'content',
  'jcr_root',
  'apps',
  'housingdevelopmentfinancecorp',
  'components',
)

const libsBaseConfig = {
  allowProxy: true,
  serializationFormat: 'xml',
  cssProcessor: ['default:none', 'min:none'],
  jsProcessor: ['default:none', 'min:none']
};

const libsBaseMin = {
  allowProxy: true,
  serializationFormat: 'xml',
};

const defaulResources = {
  cwd: 'clientlib-<clib-name>', 
  files: ['**/*.*'], 
  flatten: false, 
  ignore: ['**/*.js', '**/*.css']
}

const generateClibs = (libsArr, libsBaseConfig, ...clObj) => {
 
  clObj.forEach((cl) => {
  let resources;

  let cssObj = {
    css: {
      cwd: `clientlib-${cl.name}`,
      files: ['**/*.css'],
      flatten: false
    }
  }

  let jsObj = {
    js: {
      cwd: `clientlib-${cl.name}`,
      files: ['**/*.js'],
      flatten: false
    }
  }

  let libsBase = libsBaseConfig

  if (cl.noCss) cssObj = {}
  if (cl.noJs) jsObj = {}
  if (cl.libsBaseConfig) libsBase = cl.libsBaseConfig
  else libsBase = libsBaseConfig

   if (cl.resources) {
     cl.resources.cwd = `clientlib-${cl.name}`
     resources = { resources: cl.resources }
   } else {
     resources = {}
   }
   
   let embed = cl.embed || []

   cl.components && cl.components.forEach((comp) => {
     const libsObj = {
       ...libsBase,
       name: `clientlib-${comp}`,
       categories: [`hdfchomeloan.${comp}`],
       outputPath: path.join(COMP_DIR, cl.name, `clientlib-${comp}`),
       assets: {
         js: {
           cwd: `clientlib-${comp}`,
           files: ['**/*.js'],
           flatten: false
         },
         css: {
           cwd: `clientlib-${comp}`,
           files: ['**/*.css'],
           flatten: false
         },
       }
     }

     libsArr.push(libsObj)
     embed.push(libsObj.categories[0])
   })

   libsArr.push({
     ...libsBase,
     name: `clientlib-${cl.name}`,
     categories: [`hdfchomeloan.${cl.name}`],
     embed: embed,
     dependencies: cl.dependencies ? cl.dependencies : [],
     assets: {
       // Copy entrypoint scripts and stylesheets into the respective ClientLib
       // directories
       ...jsObj,
       ...cssObj,
       ...resources
     }
   })
  })
}

const cliArray = [
  { name: 'dependencies' },
  { name: 'site', dependencies: ['hdfchomeloan.dependencies'], resources: defaulResources },
  { name: 'base', embed: ['core.wcm.components.accordion.v1', 'core.wcm.components.tabs.v1', 'core.wcm.components.carousel.v1', 'core.wcm.components.image.v2', 'core.wcm.components.breadcrumb.v2', 'core.wcm.components.search.v1', 'core.wcm.components.form.text.v2', 'core.wcm.components.pdfviewer.v1', 'core.wcm.components.commons.datalayer.v1', 'hdfchomeloan.grid'], resources: defaulResources, libsBaseConfig: libsBaseMin },
  { name: 'mmenu' },
  { name: 'chartJs', noCss: true },
  { name: 'common', embed: ['hdfchomeloan.stalwart', 'hdfchomeloan.sha256', 'hdfchomeloan.lozad', 'hdfchomeloan.api', 'hdfchomeloan.popups'] },
  { name: 'footer' },
  { name: 'header' },
  { name: 'base-common', embed: ['hdfchomeloan.mmenu', 'hdfchomeloan.header', 'hdfchomeloan.footer', 'hdfchomeloan.adobeDatalayer'] },
  { name: 'blog' },
  { name: 'validation' },
  { name: 'homepage', embed: ['hdfchomeloan.homepageCommon', 'hdfchomeloan.mergerCalculatorTabs', 'hdfchomeloan.emiCalc', 'hdfchomeloan.eligiCalc', 'hdfchomeloan.affordCalc', 'hdfchomeloan.refCalc'] },
  { name: 'category', embed: ['hdfchomeloan.categoryCommon'] },
  { name: 'product', embed: ['hdfchomeloan.productCommon'] },
  { name: 'checklist' },
  { name: 'contact', embed: ['hdfchomeloan.contactCommon'] },
  { name: 'aboutUs' },
  { name: 'termsandconditions' },
  { name: 'emiCalc' },
  { name: 'refCalc' },
  { name: 'eligiCalc' },
  { name: 'affordCalc' },
  { name: 'investors', embed: ['hdfchomeloan.investorsCommon'] },
  { name: 'search' },
  { name: 'careers' },
  { name: 'pressrelease' },
  { name: 'blogcategory' },
  { name: 'popups' },
  { name: 'lsp' },
  { name: 'campaign', embed: ['hdfchomeloan.adobeDatalayer'] },
  { name: 'sarfaesiSales' },
  { name: 'developerPortal',embed: ['hdfchomeloan.productRevamp']  },
  { name: 'referral' },
  { name: 'locator' },
  { name: 'productRevamp', embed: ['hdfchomeloan.calculators', 'hdfchomeloan.emiCalc', 'hdfchomeloan.eligiCalc', 'hdfchomeloan.affordCalc', 'hdfchomeloan.refCalc'] },
  { name: 'generic' },
  { name: 'categoryCommon' },
  { name: 'contactCommon' },
  { name: 'homepageCommon' },
  { name: 'investorsCommon' },
  { name: 'productCommon' },
  { name: 'mergerCalculatorTabs', embed: ['hdfchomeloan.emiCalc', 'hdfchomeloan.eligiCalc', 'hdfchomeloan.affordCalc', 'hdfchomeloan.refCalc'] },
  { name: 'adminTable' },
  { name: 'api', noCss: true },
  { name: 'stalwart', noCss: true },
  { name: 'calculators' },
  { name: 'adobeDatalayer', noCss: true },
  { name: "loanDifferentCities"},
  { name: 'taxBenefitCalci'},
  { name: 'googleAPI'},
]

const libsArr = []
generateClibs(libsArr, libsBaseConfig, ...cliArray)

// Config for `aem-clientlib-generator`
module.exports = {
  context: BUILD_DIR,
  clientLibRoot: CLIENTLIB_DIR,
  libs: libsArr
};
