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

const path = require("path");
const {
  projectName,
  generateClibs,
  CLIENTLIB_DIR,
} = require("./clib-generator.js");
const BUILD_DIR = path.join(__dirname, "dist");

const libsBaseConfig = {
  // Disables default AEM Minification of clientlibs
  allowProxy: true,
  serializationFormat: "xml",
  cssProcessor: ["default:none", "min:none"],
  jsProcessor: ["default:none", "min:none"],
};

const libsBaseConfigMinify = {
  // Does not disable AEM Minification
  allowProxy: true,
  serializationFormat: "xml",
};

const cliArray = [
  { name: "dependencies" },

  {
    name: "site",
    dependencies: [`${projectName}.dependencies`],
    resources: true,
  },

  {
    name: "base",
    embed: [
      "core.wcm.components.accordion.v1,core.wcm.components.tabs.v1,core.wcm.components.carousel.v1,core.wcm.components.image.v3,core.wcm.components.breadcrumb.v2,core.wcm.components.search.v2,core.wcm.components.form.text.v2,core.wcm.components.pdfviewer.v1,core.wcm.components.form.container.v2,core.wcm.components.text.v2,core.wcm.components.embed.v1,core.wcm.components.commons.site.link",
      `${projectName}.grid`,
    ],
    resources: true,
    libsBaseConfig: libsBaseConfigMinify,
  },

  {
    name: "common",
    embed: [`${projectName}.swiperBundle`, `${projectName}.adobeDatalayer`],
    components: [
      "breadcrumbV2",
      "offersTab",
      "header",
      "footer",
      "swiper",
      "aos",
      "aria",
      "buttonWithColors",
      "teaserWithPicture",
      "extendedText",
      "mobileWidget",
      "bannerSearch",
      "sideChamber",
    ],
  },

  { name: "global" },

  { name: "adobeDatalayer" },

  {
    name: "homepage",
    components: [
      "heroBanner",
      "bankingFastEasy",
      "bankingProducts",
      "calulatorTabs",
      "neverMissDeals",
      "growingWithTrust",
      "superFastAccess",
      "parivartanComponent",
      "teaserWithImage",
      "needHelp",
      "whatsNew",
      "betterMoneyChoice",
    ],
  },

  {
    name: "homepageReverse",
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.teaserWithImage`,
      `${projectName}.bankingProducts`,
      `${projectName}.parivartanComponent`,
    ],
    components: [
      "bankingFastEasyReverse",
      "growingWithTrustReverse",
      "superFastAccessReverse",
      "whatsNewReverse",
      "fraudPatrolReverse",
    ],
  },

  {
    name: "categoryLisiting",
    embed: [
      `${projectName}.videoModal`,
      `${projectName}.heroBanner`,
      `${projectName}.teaserWithImage`,
      `${projectName}.needHelp`,
      `${projectName}.storybox`,
      `${projectName}.calulatorTabs`,
      `${projectName}.testimonial`,
      `${projectName}.housingLoanProducts`,
      `${projectName}.faqAccordion`,
    ],
    components: [
      "categoryCards",
      "allCardSection",
      "detailedAccordion",
      "stickyNavwrap",
    ],
  },

  {
    name: "category",
    embed: [
      `${projectName}.calulatorTabs`,
      `${projectName}.allCardSection`,
      `${projectName}.categoryCards`,
      `${projectName}.detailedAccordion`,
      `${projectName}.needHelp`,
      `${projectName}.neverMissDeals`,
      `${projectName}.heroBanner`,
    ],
    components: [
      "whatsNewSwiper",
      "whatsNewCards",
      "theBestThing",
      "faqAccordion",
      "cardSection",
      "categorySelector",
      "uniqueCardsSection",
      "comparePopUp",
      "testimonial",
    ],
  },

  {
    name: "betterBlogListing",
    embed: [`${projectName}.bannerSearch`, `${projectName}.theBestThing`],
    components: [
      "categorySlider",
      "blogBanner",
      "blogCarousel",
      "cardSlider",
      "blogCard",
      "blogTypeWithSlider",
      "blogTypeWithGrid",
      "newsLetter",
    ],
  },

  {
    name: "blogDetails",
    embed: [
      `${projectName}.theBestThing`,
      `${projectName}.detailedAccordion`,
      `${projectName}.faqAccordion`,
      `${projectName}.cardSlider`,
    ],
    components: [
      "linksWrap",
      "customcontainer",
      "blogDetail",
      "blogHead",
      "summary",
      "relatedData",
      "blogDetailsPrint",
      "contactusRaiseDispute",
    ],
  },
  {
    name: "blogDetailsPrint",

    components: ["blogDetailsPrint"],
  },

  {
    name: "compareCardPrint",

    components: ["compareCardPrint"],
  },

  {
    name: "productDetails",
    components: [
      "imageWithInfo",
      "benifitsCard",
      "keyFeatures",
      "videoModal",
      "docsNeeded",
      "getInstantLoan",
      "storybox",
      "benefitOffer",
      "productOffer",
      "adsBlock",
    ],
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.categoryCards`,
      `${projectName}.detailedAccordion`,
      `${projectName}.theBestThing`,
      `${projectName}.faqAccordion`,
      `${projectName}.testimonial`,
      `${projectName}.growingWithTrust`,
    ],
  },

  { name: "compare", components: ["compare-product-common", "comparecard"] },

  {
    name: "productCategory",
    components: [
      "housingLoanProducts",
      "HousingLoanInterestRates",
      "formVisionReality",
      "videoFaq",
      "housingLoanCities",
      "bannerContent",
      "homeLoanBudget",
      "infographic",
    ],
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.categoryCards`,
      `${projectName}.detailedAccordion`,
      `${projectName}.theBestThing`,
      `${projectName}.faqAccordion`,
      `${projectName}.testimonial`,
      `${projectName}.growingWithTrust`,
      `${projectName}.calulatorTabs`,
      `${projectName}.needHelp`,
      `${projectName}.imageWithInfo`,
      `${projectName}.benifitsCard`,
      `${projectName}.keyFeatures`,
      `${projectName}.videoModal`,
      `${projectName}.docsNeeded`,
      `${projectName}.getInstantLoan`,
      `${projectName}.storybox`,
      `${projectName}.benefitOffer`,
      `${projectName}.productOffer`,
      `${projectName}.adsBlock`,
      `${projectName}.cardSlider`,
    ],
  },

  {
    name: "productDetailsInnerPage",
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.detailedAccordion`,
      `${projectName}.faqAccordion`,
      `${projectName}.imageWithInfo`,
      `${projectName}.benifitsCard`,
      `${projectName}.videoModal`,
      `${projectName}.keyFeatures`,
      `${projectName}.benefitOffer`,
      `${projectName}.productOffer`,
    ],
    components: ["innerPdp"],
  },

  {
    name: "interestRate",
    components: [
      "interestRateService",
      "interestRateLeftDropDown",
      "ineterestRateWhatsNew",
      "floatingCta",
      "interestrateDropDownTabs",
      "sideChamber",
      "viewRates",
      "sharedropdown",
      "interestrateFaq",
      "interestratManAos",
    ],
    embed: [
      `${projectName}.faqAccordion`,
      `${projectName}.detailedAccordion`,
      `${projectName}.heroBanner`,
      `${projectName}.breadcrumbV2`,
      `${projectName}.theBestThing`,
    ],
  },
  {
    name: "hni",
    components: ["hniNavigation", "hniContactUs", "relationshipManager"],
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.benifitsCard`,
      `${projectName}.imageWithInfo`,
      `${projectName}.bankingFastEasy`,
      `${projectName}.bannerSearch`,
      `${projectName}.agriBranchLocator`,
    ],
  },
  {
    name: "accessibility",
  },
  {
    name: "homepageSingleClib",
    embed: [
      `${projectName}.stalwart`,
      `${projectName}.api`,
      `${projectName}.global`,
      `${projectName}.swiperBundle`,
      `${projectName}.adobeDatalayer`,
      `${projectName}.breadcrumbV2`,
      `${projectName}.offersTab`,
      `${projectName}.header`,
      `${projectName}.footer`,
      `${projectName}.swiper`,
      `${projectName}.aos`,
      `${projectName}.aria`,
      `${projectName}.buttonWithColors`,
      `${projectName}.teaserWithPicture`,
      `${projectName}.extendedText`,
      `${projectName}.mobileWidget`,
      `${projectName}.bannerSearch`,
      `${projectName}.sideChamber`,
      `${projectName}.common`,
      `${projectName}.heroBanner`,
      `${projectName}.bankingFastEasy`,
      `${projectName}.bankingProducts`,
      `${projectName}.calulatorTabs`,
      `${projectName}.neverMissDeals`,
      `${projectName}.growingWithTrust`,
      `${projectName}.superFastAccess`,
      `${projectName}.parivartanComponent`,
      `${projectName}.teaserWithImage`,
      `${projectName}.needHelp`,
      `${projectName}.whatsNew`,
      `${projectName}.betterMoneyChoice`,
    ],
  },
  {
    name: "userSegment",
    components: [
      "msmeBanner",
      "msmeWhatslooking",
      "msmeBenefeat",
      "msmeKamyabikikahaniyan",
      "businessSolutions",
      "whyHdfcBank",
      "msmeWhatsNew",
      "globalTrade",
      "kissanAccount",
      "msmeSuperfastAccess",
      "msmeDukandar",
      "lookingForCard",
      "tradeCard",
      "agriWhatsNew",
      "agritheBestThing",
      "agriBranchLocator",
      "agriPaymentMethod",
      "kisanDhan",
      "forexSolution",
      "nriCurrencyConverter",
      "barRating",
    ],
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.benifitsCard`,
      `${projectName}.superFastAccess`,
      `${projectName}.whatsNew`,
      `${projectName}.needHelp`,
      `${projectName}.theBestThing`,
      `${projectName}.calulatorTabs`,
      `${projectName}.testimonial`,
      `${projectName}.housingLoanProducts`,
      `${projectName}.bannerSearch`,
      `${projectName}.mobileWidget`,
      `${projectName}.growingWithTrust`,
      `${projectName}.benefitOffer`,
      `${projectName}.bankingFastEasy`,
      `${projectName}.detailedAccordion`,
      `${projectName}.faqAccordion`,
    ],
  },
  {
    name: "userSegmentDetails",
    components: [],
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.benifitsCard`,
      `${projectName}.superFastAccess`,
      `${projectName}.whatsNew`,
      `${projectName}.needHelp`,
      `${projectName}.theBestThing`,
      `${projectName}.calulatorTabs`,
      `${projectName}.testimonial`,
      `${projectName}.housingLoanProducts`,
      `${projectName}.bannerSearch`,
      `${projectName}.mobileWidget`,
      `${projectName}.growingWithTrust`,
      `${projectName}.benefitOffer`,
      `${projectName}.bankingFastEasy`,
      `${projectName}.categoryCards`,
      `${projectName}.detailedAccordion`,
      `${projectName}.faqAccordion`,
      `${projectName}.imageWithInfo`,
      `${projectName}.keyFeatures`,
      `${projectName}.videoModal`,
      `${projectName}.docsNeeded`,
      `${projectName}.getInstantLoan`,
      `${projectName}.storybox`,
      `${projectName}.productOffer `,
      `${projectName}.adsBlock`,
      `${projectName}.msmeBanner`,
      `${projectName}.msmeWhatslooking`,
      `${projectName}.msmeBenefeat`,
      `${projectName}.msmeKamyabikikahaniyan`,
      `${projectName}.businessSolutions`,
      `${projectName}.whyHdfcBank`,
      `${projectName}.msmeWhatsNew`,
      `${projectName}.globalTrade`,
      `${projectName}.kissanAccount`,
      `${projectName}.msmeSuperfastAccess`,
      `${projectName}.msmeDukandar`,
      `${projectName}.lookingForCard`,
      `${projectName}.tradeCard`,
      `${projectName}.agriWhatsNew`,
      `${projectName}.agritheBestThing`,
      `${projectName}.agriBranchLocator`,
      `${projectName}.agriPaymentMethod`,
      `${projectName}.kisanDhan`,
      `${projectName}.forexSolution`,
      `${projectName}.nriCurrencyConverter`,
      `${projectName}.barRating`,
      `${projectName}.allCardSection`,
      `${projectName}.whatsNewSwiper`,
      `${projectName}.categorySelector`,
      `${projectName}.uniqueCardsSection`,
      `${projectName}.comparePopUp`,
      `${projectName}.betterMoneyChoice`,
      `${projectName}.innerPdp`,
    ],
  },
  {
    name: "careersContactUs",
    components: ["diversityAndInclusion", "gallery", 'awards', "howWeHire", "careersOpportunities", "ourPartners", "socialImpact", "careForEmployees", "careerStickyWrap", "contactUsBanner", "serviceOnline", "contactusContact", "additionalInfo"],
    embed: [`${projectName}.heroBanner`, `${projectName}.superFastAccess`, `${projectName}.tradeCard`, `${projectName}.whyHdfcBank`, `${projectName}.formVisionReality`, `${projectName}.msmeBenefeat`, `${projectName}.benefitOffer`, `${projectName}.parivartanComponent`, `${projectName}.teaserWithImage`, `${projectName}.imageWithInfo`, `${projectName}.faqAccordion`, `${projectName}.benifitsCard`, `${projectName}.detailedAccordion`, `${projectName}.careForEmployees`, `${projectName}.msmeWhatslooking`, `${projectName}.cardSlider`],
  },
  {
    name: "csrInvestors",
    components: ["otherInitiative", "ruralDevelopment", "ourCommitment", "csrCommittee", "csrParivartan", "viewCompleteReport", "ourPartners"],
    embed: [`${projectName}.msmeWhatslooking`, `${projectName}.benifitsCard`, `${projectName}.tradeCard`, `${projectName}.socialImpact`, `${projectName}.heroBanner`, `${projectName}.careerStickyWrap`, `${projectName}.kisanDhan`, `${projectName}.cardSlider`, `${projectName}.getInstantLoan`, `${projectName}.bankingProducts`, `${projectName}.careForEmployees`, `${projectName}.gallery`,`${projectName}.faqAccordion`, `${projectName}.keyFeatures`, `${projectName}.csrInnerDistrictCards`]
  },
  {
    name: "aboutUs",
    components: ["leadersHelm", "whoWeAre", "winningTeam", "ourValues"],
    embed: [`${projectName}.theBestThing`]
  },
  {
    name:"otherSupports",
    components:["supportLinks","grievanceRedressalDigitalBanner","bankingOmbudsman","grievanceProductDetails","emergencyServices","careForEmployeesWithoutSwiper","reportUnauthorized","grievanceRedressalOfficer"],
    embed:[`${projectName}.heroBanner`, `${projectName}.contactUsBanner`, `${projectName}.benifitsCard`,`${projectName}.careForEmployees`,`${projectName}.contactusContact`]
  },
  {
    name: "csrInner",
    components: ["csrParivartan", "viewCompleteReport", "csrInnerDistrictCards"]
  }
];

const libsArr = [];
generateClibs(libsArr, libsBaseConfig, ...cliArray);

// Config for `aem-clientlib-generator`
module.exports = {
  context: BUILD_DIR,
  clientLibRoot: CLIENTLIB_DIR,
  libs: libsArr,
};
