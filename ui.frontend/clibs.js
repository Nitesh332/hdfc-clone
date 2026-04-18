[
  {
    ...libsBaseConfig,
    name: 'clientlib-dependencies',
    categories: ['hdfchomeloan.dependencies'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-dependencies',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-dependencies',
        files: ['**/*.css'],
        flatten: false
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-site',
    categories: ['hdfchomeloan.site'],
    dependencies: ['hdfchomeloan.dependencies'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-site',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-site',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-site',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    allowProxy: true,
    serializationFormat: 'xml',
    name: 'clientlib-base',
    categories: ['hdfchomeloan.base'],
    embed: ['core.wcm.components.accordion.v1', 'core.wcm.components.tabs.v1', 'core.wcm.components.carousel.v1', 'core.wcm.components.image.v2', 'core.wcm.components.breadcrumb.v2', 'core.wcm.components.search.v1', 'core.wcm.components.form.text.v2', 'core.wcm.components.pdfviewer.v1', 'core.wcm.components.commons.datalayer.v1', 'hdfchomeloan.grid'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-base',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-base',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-base',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  // {
  //   ...libsBaseConfig,
  //   name: 'clientlib-bootstrap',
  //   categories: ['hdfchomeloan.bootstrap'],
  //   assets: {
  //     // Copy entrypoint scripts and stylesheets into the respective ClientLib
  //     // directories
  //     js: {
  //       cwd: 'clientlib-bootstrap',
  //       files: ['**/*.js'],
  //       flatten: false
  //     },
  //     css: {
  //       cwd: 'clientlib-bootstrap',
  //       files: ['**/*.css'],
  //       flatten: false
  //     },

  //     // Copy all other files into the `resources` ClientLib directory
  //     resources: {
  //       cwd: 'clientlib-bootstrap',
  //       files: ['**/*.*'],
  //       flatten: false,
  //       ignore: ['**/*.js', '**/*.css']
  //     }
  //   }
  // },
  {
    ...libsBaseConfig,
    name: 'clientlib-mmenu',
    categories: ['hdfchomeloan.mmenu'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-mmenu',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-mmenu',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-mmenu',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-chartJs',
    categories: ['hdfchomeloan.chartJs'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-chartJs',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-chartJs',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-chartJs',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-common',
    categories: ['hdfchomeloan.common'],
    embed: ['hdfchomeloan.validation', 'hdfchomeloan.lozad', 'hdfchomeloan.stalwart', 'hdfchomeloan.api', 'hdfchomeloan.popups'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-common',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-common',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-common',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-footer',
    categories: ['hdfchomeloan.footer'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-footer',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-footer',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-footer',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-header',
    categories: ['hdfchomeloan.header'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-header',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-header',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-header',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-base-common',
    categories: ['hdfchomeloan.base-common'],
    embed: ['hdfchomeloan.mmenu', 'hdfchomeloan.header', 'hdfchomeloan.footer', 'hdfchomeloan.adobeDatalayer'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-base-common',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-base-common',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-base-common',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-blog',
    categories: ['hdfchomeloan.blog-common'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-blog',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-blog',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-blog',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },

  {
    ...libsBaseConfig,
    name: 'clientlib-validation',
    categories: ['hdfchomeloan.validation'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-validation',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-validation',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-validation',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-homepage',
    categories: ['hdfchomeloan.homepage'],
    embed: ['hdfchomeloan.homepageCommon', 'hdfchomeloan.emi-calculator', 'hdfchomeloan.eligibility-calculator', 'hdfchomeloan.affordability-calculator', 'hdfchomeloan.refinance-calculator'],

    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-homepage',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-homepage',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-homepage',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-category',
    categories: ['hdfchomeloan.category'],
    embed: ['hdfchomeloan.categoryCommon'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-category',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-category',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-category',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-product',
    categories: ['hdfchomeloan.product'],
    embed: ['hdfchomeloan.productCommon'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-product',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-product',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-product',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-checklist',
    categories: ['hdfchomeloan.checklist'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-checklist',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-checklist',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-checklist',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-contact',
    categories: ['hdfchomeloan.contact'],
    embed: ['hdfchomeloan.contactCommon'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-contact',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-contact',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-contact',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-aboutUs',
    categories: ['hdfchomeloan.aboutUs'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-aboutUs',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-aboutUs',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-aboutUs',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-termsandconditions',
    categories: ['hdfchomeloan.termsandconditions'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-termsandconditions',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-termsandconditions',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-termsandconditions',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-calculators',
    categories: ['hdfchomeloan.calculators'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-calculators',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-calculators',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-calculators',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-emiCalc',
    categories: ['hdfchomeloan.emi-calculator'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-emiCalc',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-emiCalc',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-emiCalc',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-refCalc',
    categories: ['hdfchomeloan.refinance-calculator'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-refCalc',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-refCalc',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-refCalc',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-eligiCalc',
    categories: ['hdfchomeloan.eligibility-calculator'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-eligiCalc',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-eligiCalc',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-eligiCalc',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-affordCalc',
    categories: ['hdfchomeloan.affordability-calculator'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-affordCalc',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-affordCalc',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-affordCalc',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-investors',
    categories: ['hdfchomeloan.investors'],
    embed: ['hdfchomeloan.investorsCommon'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-investors',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-investors',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-investors',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-search',
    categories: ['hdfchomeloan.search'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-search',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-search',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-search',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-careers',
    categories: ['hdfchomeloan.careers'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-careers',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-careers',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-careers',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-pressrelease',
    categories: ['hdfchomeloan.pressrelease'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-pressrelease',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-pressrelease',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-pressrelease',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-blogcategory',
    categories: ['hdfchomeloan.blog-category'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-blogcategory',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-blogcategory',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-blogcategory',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-popups',
    categories: ['hdfchomeloan.popups'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-popups',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-popups',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-popups',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-lsp',
    categories: ['hdfchomeloan.lsp'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-lsp',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-lsp',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-lsp',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-campaign',
    categories: ['hdfchomeloan.campaign'],
    embed: ['hdfchomeloan.adobeDatalayer'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-campaign',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-campaign',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-campaign',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-sarfaesiSales',
    categories: ['hdfchomeloan.sarfaesiSales'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-sarfaesiSales',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-sarfaesiSales',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-sarfaesiSales',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-developerPortal',
    categories: ['hdfchomeloan.developerPortal'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-developerPortal',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-developerPortal',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-developerPortal',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-adobeDatalayer',
    categories: ['hdfchomeloan.adobeDatalayer'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-adobeDatalayer',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-adobeDatalayer',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-adobeDatalayer',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-referral',
    categories: ['hdfchomeloan.referral'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-referral',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-referral',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-referral',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-locator',
    categories: ['hdfchomeloan.locator'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-locator',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-locator',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-locator',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-productRevamp',
    categories: ['hdfchomeloan.productRevamp'],
    embed: ['hdfchomeloan.calculators', 'hdfchomeloan.emi-calculator', 'hdfchomeloan.eligibility-calculator', 'hdfchomeloan.affordability-calculator', 'hdfchomeloan.refinance-calculator'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-productRevamp',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-productRevamp',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-productRevamp',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-generic',
    categories: ['hdfchomeloan.generic'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-generic',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-generic',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-generic',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-categoryCommon',
    categories: ['hdfchomeloan.categoryCommon'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-categoryCommon',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-categoryCommon',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-categoryCommon',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-contactCommon',
    categories: ['hdfchomeloan.contactCommon'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-contactCommon',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-contactCommon',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-contactCommon',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-homepageCommon',
    categories: ['hdfchomeloan.homepageCommon'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-homepageCommon',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-homepageCommon',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-homepageCommon',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-investorsCommon',
    categories: ['hdfchomeloan.investorsCommon'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-investorsCommon',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-investorsCommon',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-investorsCommon',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-productCommon',
    categories: ['hdfchomeloan.productCommon'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-productCommon',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-productCommon',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-productCommon',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
    ...libsBaseConfig,
    name: 'clientlib-mergerCalculatorTabs',
    categories: ['hdfchomeloan.mergerCalculatorTabs'],
    assets: {
      // Copy entrypoint scripts and stylesheets into the respective ClientLib
      // directories
      js: {
        cwd: 'clientlib-mergerCalculatorTabs',
        files: ['**/*.js'],
        flatten: false
      },
      css: {
        cwd: 'clientlib-mergerCalculatorTabs',
        files: ['**/*.css'],
        flatten: false
      },

      // Copy all other files into the `resources` ClientLib directory
      resources: {
        cwd: 'clientlib-mergerCalculatorTabs',
        files: ['**/*.*'],
        flatten: false,
        ignore: ['**/*.js', '**/*.css']
      }
    }
  },
  {
      ...libsBaseConfig,
      name: "clientlib-loanDifferentCities",
      categories: ["hdfchomeloan.loanDifferentCities"],
      assets: {
        // Copy entrypoint scripts and stylesheets into the respective ClientLib
        // directories
        js: {
          cwd: "clientlib-loanDifferentCities",
          files: ["**/*.js"],
          flatten: false,
        },
        css: {
          cwd: "clientlib-loanDifferentCities",
          files: ["**/*.css"],
          flatten: false,
        },

        // Copy all other files into the `resources` ClientLib directory
        resources: {
          cwd: "clientlib-loanDifferentCities",
          files: ["**/*.*"],
          flatten: false,
          ignore: ["**/*.js", "**/*.css"],
        },
      },
    },
    {
      ...libsBaseConfig,
      name: 'clientlib-taxBenefitCalci',
      categories: ['hdfchomeloan.taxBenefitCalci'],
      assets: {
        // Copy entrypoint scripts and stylesheets into the respective ClientLib
        // directories
        js: {
          cwd: 'clientlib-taxBenefitCalci',
          files: ['**/*.js'],
          flatten: false
        },
        css: {
          cwd: 'clientlib-taxBenefitCalci',
          files: ['**/*.css'],
          flatten: false
        },
  
        // Copy all other files into the `resources` ClientLib directory
        resources: {
          cwd: 'clientlib-taxBenefitCalci',
          files: ['**/*.*'],
          flatten: false,
          ignore: ['**/*.js', '**/*.css']
        }
      }
    },
    {
      ...libsBaseConfig,
      name: 'clientlib-googleAPI',
      categories: ['hdfchomeloan.googleAPI'],
      assets: {
        // Copy entrypoint scripts and stylesheets into the respective ClientLib
        // directories
        js: {
          cwd: 'clientlib-googleAPI',
          files: ['**/*.js'],
          flatten: false
        },
        css: {
          cwd: 'clientlib-googleAPI',
          files: ['**/*.css'],
          flatten: false
        },
  
        // Copy all other files into the `resources` ClientLib directory
        resources: {
          cwd: 'clientlib-googleAPI',
          files: ['**/*.*'],
          flatten: false,
          ignore: ['**/*.js', '**/*.css']
        }
      }
    },
]