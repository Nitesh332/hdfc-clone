'use strict';

const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const TSConfigPathsPlugin = require('tsconfig-paths-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
// const ESLintPlugin = require('eslint-webpack-plugin');

const SOURCE_ROOT = __dirname + '/src/main/webpack';

const resolve = {
    extensions: ['.js', '.ts'],
    plugins: [new TSConfigPathsPlugin({
        configFile: './tsconfig.json'
    })]
};

module.exports = {
    resolve: resolve,
    entry: {
        site: SOURCE_ROOT + '/site/main.ts',
        base: SOURCE_ROOT + '/base/main.ts',
        common: SOURCE_ROOT + '/clientlibs/common/main.ts',
        mmenu: SOURCE_ROOT + '/clientlibs/mmenu/main.ts',
        header: SOURCE_ROOT + '/clientlibs/header/main.ts',
        footer: SOURCE_ROOT + '/clientlibs/footer/main.ts',
        validation: SOURCE_ROOT + '/clientlibs/validation/main.ts',
        homepage: SOURCE_ROOT + '/clientlibs/homepage/main.ts',
        category: SOURCE_ROOT + '/clientlibs/category/main.ts',
        product: SOURCE_ROOT + '/clientlibs/products/main.ts',
        aboutUs: SOURCE_ROOT + '/clientlibs/aboutUs/main.ts',
        termsandconditions: SOURCE_ROOT + '/clientlibs/termsandconditions/main.ts',
        calculators: SOURCE_ROOT + '/clientlibs/calculators/main.ts',
        emiCalc: SOURCE_ROOT + '/clientlibs/emiCalc/main.ts', 
        refCalc: SOURCE_ROOT + '/clientlibs/refCalc/main.ts', 
        affordCalc: SOURCE_ROOT + '/clientlibs/affordCalc/main.ts', 
        eligiCalc: SOURCE_ROOT + '/clientlibs/eligiCalc/main.ts',
        investors: SOURCE_ROOT + '/clientlibs/investors/main.ts', 
        checklist: SOURCE_ROOT + '/clientlibs/checklist/main.ts',
        contact: SOURCE_ROOT + '/clientlibs/contact/main.ts',
        search: SOURCE_ROOT + '/clientlibs/search/main.ts',
        careers: SOURCE_ROOT + '/clientlibs/careers/main.ts',
        blog: SOURCE_ROOT + '/clientlibs/blog/main.ts',
        pressrelease: SOURCE_ROOT + '/clientlibs/pressrelease/main.ts',
        blogcategory: SOURCE_ROOT + '/clientlibs/blogcategory/main.ts',
        lsp: SOURCE_ROOT + '/clientlibs/lsp/main.ts',
        sarfaesiSales: SOURCE_ROOT + '/clientlibs/sarfaesiSales/main.ts',
        developerPortal: SOURCE_ROOT + '/clientlibs/developerPortal/main.ts',
        popups: SOURCE_ROOT + '/clientlibs/popups/main.ts',
        adobeDatalayer: SOURCE_ROOT + '/clientlibs/adobeDatalayer/main.ts',
        campaign: SOURCE_ROOT + '/clientlibs/campaign/main.ts',
        referral: SOURCE_ROOT + '/clientlibs/referral/main.ts',
        locator: SOURCE_ROOT + '/clientlibs/locator/main.ts',
        productRevamp: SOURCE_ROOT + '/clientlibs/revamps/product/main.ts',
        adminTable: SOURCE_ROOT + '/clientlibs/adminTable/main.ts',
        generic: SOURCE_ROOT + '/clientlibs/generic/main.ts',
        stalwart: SOURCE_ROOT + '/clientlibs/stalwart/main.ts',
        api: SOURCE_ROOT + '/clientlibs/api/main.ts',
        categoryCommon: SOURCE_ROOT + '/clientlibs/optimization/categoryCommon/main.ts',
        contactCommon: SOURCE_ROOT + '/clientlibs/optimization/contactCommon/main.ts',
        homepageCommon: SOURCE_ROOT + '/clientlibs/optimization/homepageCommon/main.ts',
        investorsCommon: SOURCE_ROOT + '/clientlibs/optimization/investorsCommon/main.ts',
        productCommon: SOURCE_ROOT + '/clientlibs/optimization/productCommon/main.ts',
        chartJs: SOURCE_ROOT + '/clientlibs/chartJs/main.ts',
        mergerCalculatorTabs: SOURCE_ROOT + '/clientlibs/mergerCalculatorTabs/main.ts',
        loanDifferentCities: SOURCE_ROOT + "/clientlibs/loanDifferentCities/main.ts",
        taxBenefitCalci: SOURCE_ROOT + "/clientlibs/taxBenefitCalci/main.ts",
        googleAPI: SOURCE_ROOT + "/clientlibs/googleAPI/main.ts",
    },
    output: {
      filename: (chunkData) => {
        return `clientlib-${chunkData.chunk.name}/[name].js`;
      },
      path: path.resolve(__dirname, 'dist')
    },
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                exclude: /node_modules/,
                use: [
                    {
                        loader: 'ts-loader'
                    },
                    {
                        loader: 'glob-import-loader',
                        options: {
                            resolve: resolve
                        }
                    }
                ]
            },
            {
                test: /\.scss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    {
                        loader: 'css-loader',
                        options: {
                            url: false
                        }
                    },
                    {
                        loader: 'postcss-loader',
                        options: {
                            plugins() {
                                return [
                                    require('autoprefixer')
                                ];
                            }
                        }
                    },
                    {
                        loader: 'sass-loader',
                    },
                    {
                        loader: 'glob-import-loader',
                        options: {
                            resolve: resolve
                        }
                    }
                ]
            },
        ]
    },
    plugins: [
        new CleanWebpackPlugin(),
        // new ESLintPlugin({
        //     extensions: ['js', 'ts', 'tsx']
        // }),
        new MiniCssExtractPlugin({
            filename: 'clientlib-[name]/[name].css'
        }),
        new CopyWebpackPlugin({
            patterns: [
                { from: path.resolve(__dirname, SOURCE_ROOT + '/resources'), to: './clientlib-site/' }
            ]
        })
    ],
    stats: {
        assetsSort: 'chunks',
        builtAt: true,
        children: false,
        chunkGroups: true,
        chunkOrigins: true,
        colors: false,
        errors: true,
        errorDetails: true,
        env: true,
        modules: false,
        performance: true,
        providedExports: false,
        source: false,
        warnings: true
    }
};
