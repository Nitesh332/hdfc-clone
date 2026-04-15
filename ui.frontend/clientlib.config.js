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
    embed: [`${projectName}.swiperBundle`, `${projectName}.adobeDatalayer`, `${projectName}.global`],
    components: [
      "breadcrumbV2",
      "offersTab",
      "header",
      "footer",
      "swiper",
      "aos",
      "aria",
      "lozad",
      "buttonWithColors",
      "teaserWithPicture",
      "extendedText",
      "mobileWidget",
      "bannerSearch",
      "sideChamber",
      "audioPopup",
      "stickyBar",
      "productSticky"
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
      "howToSlider"
    ],
  },
  {
    name: "homepageSeo",
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.calulatorTabs`,
      `${projectName}.whatsNew`,
    ],
    components: [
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
      `${projectName}.formVisionReality`,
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
      `${projectName}.categoryCards`,
      `${projectName}.detailedAccordion`,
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
    name: "tabsCalculator",
    embed: [
      `${projectName}.calulatorTabs`,
      `${projectName}.commonCalculator`,
    ]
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

  { name: "compare", components: ["compare-product-common", "comparecard", "compareCardPrint"] },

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
    name: "userSegment",
    components: [
      "msmeWhatslooking",
      "msmeBenefeat",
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
      "msmeKamyabikikahaniyan",
    ],
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.benifitsCard`,
      `${projectName}.superFastAccess`,
      `${projectName}.whatsNew`,
      `${projectName}.needHelp`,
      `${projectName}.theBestThing`,
      `${projectName}.testimonial`,
      `${projectName}.housingLoanProducts`,
      `${projectName}.growingWithTrust`,
      `${projectName}.benefitOffer`,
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
    name: "productDetailsInnerPage",
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.detailedAccordion`,
      `${projectName}.faqAccordion`,
      `${projectName}.imageWithInfo`,
      `${projectName}.benifitsCard`,
      `${projectName}.keyFeatures`,
      `${projectName}.benefitOffer`,
      `${projectName}.kissanAccount`,
      `${projectName}.productOffer`
    ],
    components: ["innerPdp"],
  },

  {
    name: "careersContactUs",
    components: [
      "diversityAndInclusion",
      "gallery",
      "awards",
      "howWeHire",
      "careersOpportunities",
      "ourPartners",
      "socialImpact",
      "careForEmployees",
      "careerStickyWrap",
      "contactUsBanner",
      "serviceOnline",
      "contactusContact",
      "additionalInfo",
      "contactusRaiseDispute",
      "employeeSuccessStories",
      "careersPopup",
    ],
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.superFastAccess`,
      `${projectName}.tradeCard`,
      `${projectName}.whyHdfcBank`,
      `${projectName}.formVisionReality`,
      `${projectName}.msmeBenefeat`,
      `${projectName}.benefitOffer`,
      `${projectName}.parivartanComponent`,
      `${projectName}.teaserWithImage`,
      `${projectName}.imageWithInfo`,
      `${projectName}.faqAccordion`,
      `${projectName}.benifitsCard`,
      `${projectName}.detailedAccordion`,
      `${projectName}.careForEmployees`,
      `${projectName}.msmeWhatslooking`,
      `${projectName}.cardSlider`,
      `${projectName}.videoModal`,
      `${projectName}.investorRelation`,

    ],
  },

  {
    name: "csrInvestors",
    components: [
      "otherInitiative",
      "ruralDevelopment",
      "ourCommitment",
      "csrCommittee",
      "csrParivartan",
      "viewCompleteReport",
      "ourPartners",
      "invertorSocial",
      "csrInnerDistrictCards",
      "otherDisclosures",
      "impactReport",
      "stateReports",
      "investorSignUp",
      "reportBox",
      "mediaRoom",
      "investor",
      "stakeholder",
      "investorTable",
      "contactUsMedia",
      "emergencyServices",
      "stockPrice",
    ],

    embed: [
      `${projectName}.msmeWhatslooking`,
      `${projectName}.benifitsCard`,
      `${projectName}.tradeCard`,
      `${projectName}.socialImpact`,
      `${projectName}.heroBanner`,
      `${projectName}.careerStickyWrap`,
      `${projectName}.videoModal`,
      `${projectName}.kisanDhan`,
      `${projectName}.cardSlider`,
      `${projectName}.getInstantLoan`,
      `${projectName}.bankingProducts`,
      `${projectName}.careForEmployees`,
      `${projectName}.gallery`,
      `${projectName}.faqAccordion`,
      `${projectName}.keyFeatures`,
      `${projectName}.csrInnerDistrictCards`,
      `${projectName}.formVisionReality`,
      `${projectName}.serviceOnline`,
      `${projectName}.blogTypeWithSlider`,
      `${projectName}.detailedAccordion`,
      `${projectName}.additionalInfo`,
      `${projectName}.hniNavigation`,
      `${projectName}.contactusRaiseDispute`,
      `${projectName}.leadersHelm`,
      `${projectName}.logoImage`,
    ],
  },

  {
    name: "aboutUs",
    components: [
      "leadersHelm",
      "whoWeAre",
      "winningTeam",
      "ourValues",
      "ourBusiness",
      "successStory",
      "investorRelation",
    ],
    embed: [
      `${projectName}.theBestThing`,
      `${projectName}.keyFeatures`,
      `${projectName}.awards`,
      `${projectName}.contactusRaiseDispute`,
      `${projectName}.heroBanner`,
      `${projectName}.formVisionReality`,
    ],
  },

  {
    name: "accessibility",
  },

  {
    name: "sitemap",
  },

  {
    name: "seoXfComponent",
  },

  {
    name: "compareZoom",
  },

  {
    name: "compareCommon",
    embed: [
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
      `${projectName}.lozad`,
      `${projectName}.buttonWithColors`,
      `${projectName}.teaserWithPicture`,
      `${projectName}.extendedText`,
      `${projectName}.mobileWidget`,
      `${projectName}.bannerSearch`,
      `${projectName}.sideChamber`,
      `${projectName}.audioPopup`
    ],
  },

  {
    name: "otherSupports",
    components: [
      "supportLinks",
      "grievanceRedressalDigitalBanner",
      "bankingOmbudsman",
      "grievanceProductDetails",
      "careForEmployeesWithoutSwiper",
      "reportUnauthorized",
      "grievanceRedressalOfficer",
      "logoImage",
      "aboutUsProfileDetails",
      "boardOfDirectorsCards",
      "logoutSuccess",
      "logoutRateExperience",
      "nodalOfficer",
      "reserveBankOmbudsman",
      "seniorManagement",
      "fullWidthPdfComponent",
      "page404Banner",
      "productRedirections",
    ],
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.contactUsBanner`,
      `${projectName}.benifitsCard`,
      `${projectName}.careForEmployees`,
      `${projectName}.contactusContact`,
      `${projectName}.contactusRaiseDispute`,
      `${projectName}.tradeCard`,
      `${projectName}.msmeBenefeat`,
      `${projectName}.msme-globalTrade`,
      `${projectName}.benefitOffer`,
      `${projectName}.stateReports`,
      `${projectName}.getInstantLoan`,
      `${projectName}.bankingProducts`,
      `${projectName}.additionalInfo`,
      `${projectName}.detailedAccordion`,
      `${projectName}.faqAccordion`,
      `${projectName}.theBestThing`,
      `${projectName}.careerStickyWrap`,
      `${projectName}.formVisionReality`,
      `${projectName}.serviceOnline`,
      `${projectName}.blogTypeWithSlider`,
      `${projectName}.hniNavigation`,
      `${projectName}.allCardSection`,
      `${projectName}.leadersHelm`,
      `${projectName}.cardSlider`,
      `${projectName}.investorRelation`,
      `${projectName}.ourValues`,
      `${projectName}.cardSlider`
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
    ],
  },

  {
    name: "blogDetailsPrint",

    components: ["blogDetailsPrint"],
  },

  {
    name: "calculators",
    embed: [`${projectName}.loanAgainstProperty`,
    `${projectName}.twoWheelerLoanEmi`,
    `${projectName}.superBikeLoanEmi`,
    `${projectName}.sipCalculator`,
    `${projectName}.loanAgainstCarEmi`,
    `${projectName}.tractorLoanEmi`,
    `${projectName}.personalLoanCalculator`,
    `${projectName}.homeLoanCalculator`,
    `${projectName}.newCarLoan`,
    `${projectName}.preOwnedCarLoanCalculator`,
    `${projectName}.goldLoanEligibilityCalculator`,
    `${projectName}.homeLoanAffordabilityCalculator`,
    `${projectName}.eligibilityHomeLoanCalculator`, 
    `${projectName}.homeLoanRefinanceCalculator`,
    `${projectName}.tataNeuInfinity`,
    `${projectName}.tataNeuLoanCalculator`,
    `${projectName}.moneybackMillenniaCalculator`,
    `${projectName}.shopeersStopMassCalculator`,
    `${projectName}.shopperStopBlackCalculator`,
    `${projectName}.bizFirst`,
    `${projectName}.upiRupayCreditCardSavingsCalculator`,
    `${projectName}.regaliaGoldLoan`,
    `${projectName}.businessDebitCard`,
    `${projectName}.swiggyCalculator`,
    `${projectName}.millenniaDebitCard`,
    `${projectName}.bizPowerCalculator`,
    `${projectName}.bizGrow`,
    `${projectName}.overdraftCalculator`,
    `${projectName}.workingCapitalCalculator`,
    `${projectName}.marriottBonvoySavingsCalculator`,
    `${projectName}.ssyCalculator`,
    `${projectName}.ppfCalculator`,
    `${projectName}.platinumDebitCard`,
    `${projectName}.dinersBlackMetalCreditCardCalculator`,
    `${projectName}.moneybackDebitCardCashbackCalculator`,
    `${projectName}.cashCreditCalculator`,
    `${projectName}.goldLoanEmiCalc`,
    `${projectName}.electricVehicle`,
    `${projectName}.millenniaDebitCard`,
    `${projectName}.womenDebitCard`,
    `${projectName}.bizGrow`,
    `${projectName}.recurringDepositCalculator`,
    `${projectName}.fixedDeposit`,
    `${projectName}.ambCalculator`,
    `${projectName}.creditCardEasyEmiCalc`,
    `${projectName}.debitCardEasyEmiCalc`,
    `${projectName}.ambCalculator`,
    `${projectName}.aprCalculator`,
  ]
  },

  {
    name: "commonCalculator",
  },
  {
    name: "womenDebitCardCalc",
    components: ["womenDebitCard"],
  },
  {
    name: "fixedDepositCalc",
    components: ["fixedDeposit"],
    embed:[`${projectName}.recurringDepositCalculator`]
  },
  {
    name: "cashCreditCalculatorCalc",
    components: ["cashCreditCalculator"],
  },
  {
    name: "marriottBonvoySavingsCalc",
    components: ["marriottBonvoySavingsCalculator"],
  },
  {
    name: "moneybackDebitCardCashbackCalculatorCalc",
    components: ["moneybackDebitCardCashbackCalculator"],
  },
  {
    name: "dinersBlackMetalCreditCardCalc",
    components: ["dinersBlackMetalCreditCardCalculator"],
  },
  {
    name: "overdraftCalc",
    components: ["overdraftCalculator"],
  },
  {
    name: "workingCapitalCalc",
    components: ["workingCapitalCalculator"],
  },
  {
    name: "ssyCalc",
    components: ["ssyCalculator"],
  },
  {
    name: "ppfCalc",
    components: ["ppfCalculator"],
  },
  {
    name: "recurringDepositCalc",
    components: ["recurringDepositCalculator"]
  },
  {
    name: "upiRupayCreditCardSavingsCalculatorCalc",
    components: ["upiRupayCreditCardSavingsCalculator"]
  },
  {
    name: "tataNeuLoanCalculatorCalc",
    components: ["tataNeuLoanCalculator"]
  },
  {
    name: "shopeersStopMassCalc",
    components: ["shopeersStopMassCalculator"]
  },
  {
    name: "regaliaGoldLoanCalc",
    components: ["regaliaGoldLoan"]
  },
  {
    name: "loanAgainstPropertyCalc",
    components: ["loanAgainstProperty"]
  },
  {
    name: "twoWheelerLoanEmiCalc",
    components: ["twoWheelerLoanEmi"]
  },
  {
    name: "superBikeLoanEmiCalc",
    components: ["superBikeLoanEmi"]
  },
  {
    name: "sipCalculatorCalc",
    components: ["sipCalculator"]
  },
  {
    name: "loanAgainstCarEmiCalc",
    components: ["loanAgainstCarEmi"]
  },
  {
    name: "tractorLoanEmiCalc",
    components: ["tractorLoanEmi"]
  },
  {
    name: "personalLoanCalculatorCalc",
    components: ["personalLoanCalculator"]
  },
  {
    name: "homeLoanCalculatorCalc",
    components: ["homeLoanCalculator"]
  },
  {
    name: "newCarLoanCalc",
    components: ["newCarLoan"]
  },
  {
    name: "preOwnedCarLoanCalculatorCalc",
    components: ["preOwnedCarLoanCalculator"]
  },
  {
    name: "goldLoanEligibilityCalculatorCalc",
    components: ["goldLoanEligibilityCalculator"]
  },
  {
    name: "homeLoanAffordabilityCalculatorCalc",
    components: ["homeLoanAffordabilityCalculator"]
  },
  {
    name: "eligibilityHomeLoanCalculatorCalc",
    components: ["eligibilityHomeLoanCalculator"]
  },
  {
    name: "homeLoanRefinanceCalculatorCalc",
    components: ["homeLoanRefinanceCalculator"]
  },
  {
    name: "tataNeuInfinityCalc",
    components: ["tataNeuInfinity"]
  },
  {
    name: "moneybackMillenniaCalc",
    components: ["moneybackMillenniaCalculator"]
  },
  {
    name: "bizFirstCalc",
    components: ["bizFirst"]
  },
  {
    name: "bizGrowCalci",
    components: ["bizGrow"]
  },
  {
    name: "bizPowerCalc",
    components: ["bizPowerCalculator"]
  },
  
  {
    name: "swiggyCalc",
    components: ["swiggyCalculator"]
  },
  {
    name: "shopperStopBlackCalc",
    components: ["shopperStopBlackCalculator"]
  },
  {
    name: "platinumDebitCardCalc",
    components: ["platinumDebitCard"]
  },
  {
    name: "electricVehicleCalc",
    components: ["electricVehicle"]
  },
  {
    name: "businessDebitCardCalc",
    components: ["businessDebitCard"]
  },
  {
    name: "millenniaDebitCardCalc",
    components: ["millenniaDebitCard"]
  },
  {
    name: "goldLoanEmiCalculator",
    components: ["goldLoanEmiCalc"]
  },
  {
    name: "irctcCalc",
    components: ["irctcCalculator"]
  },
  {
    name: "ambCalc",
    components: ["ambCalculator"]
  },
  {
    name: "creditCardEasyEmiCalc",
    components: ["creditCardEasyEmiCalculator"]
  },
  {
    name: "debitCardEasyEmiCalc",
    components: ["debitCardEasyEmiCalculator"]
  },
  {
    name: "ambCalc",
    components: ["ambCalculator"]
  },
  {
    name: "aprCalc",
    components: ["aprCalculator"]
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
      `${projectName}.stickyBar`,
      `${projectName}.howToSlider`,
    ],
  },

  {
    name: "allDrops",
    embed: [
      `${projectName}.heroBanner`,
      `${projectName}.bankingFastEasy`,
      `${projectName}.superFastAccess`,
      `${projectName}.calulatorTabs`,
      `${projectName}.growingWithTrust`,
      `${projectName}.neverMissDeals`,
      `${projectName}.tradeCard`,
      `${projectName}.whyHdfcBank`,
      `${projectName}.videoModal`,
      `${projectName}.testimonial`,
      `${projectName}.lookingForCard`,
      `${projectName}.needHelp`,
      `${projectName}.bannerSearch`,
      `${projectName}.whatsNewSwiper`,
      `${projectName}.agriPaymentMethod`,
      `${projectName}.agriWhatsNew`,
      `${projectName}.agriBranchLocator`,
      `${projectName}.agriPaymentMethod`,
      `${projectName}.msmeSuperfastAccess`,
      `${projectName}.msmeDukandar`,
      `${projectName}.housingLoanProducts`,
      `${projectName}.kissanAccount`,
      `${projectName}.globalTrade`,
      `${projectName}.msmeWhatsNew`,
      `${projectName}.HousingLoanInterestRates`,
      `${projectName}.videoFaq`,
      `${projectName}.betterMoneyChoice`,
      `${projectName}.formVisionReality`,
      `${projectName}.bannerContent`,
      `${projectName}.detailedAccordion`,
      `${projectName}.homeLoanBudget`,
      `${projectName}.housingLoanCities`,
      `${projectName}.whatsNewCards`,
      `${projectName}.infographic`,
      `${projectName}.stickyNavwrap`,
      `${projectName}.allCardSection`,
      `${projectName}.categoryCards`,
      `${projectName}.msmeBenefeat`,
      `${projectName}.benefitOffer`,
      `${projectName}.parivartanComponent`,
      `${projectName}.productOffer`,
      `${projectName}.teaserWithImage`,
      `${projectName}.imageWithInfo`,
      `${projectName}.detailedAccordion`,
      `${projectName}.msmeKamyabikikahaniyan`,
      `${projectName}.careForEmployees`,
      `${projectName}.businessSolutions`,
      `${projectName}.adsBlock`,
      `${projectName}.cardSlider`,
      `${projectName}.msmeWhatslooking`,
      `${projectName}.socialImpact`,
      `${projectName}.nriCurrencyConverter`,
      `${projectName}.careerStickyWrap`,
      `${projectName}.kisanDhan`,
      `${projectName}.barRating`,
      `${projectName}.forexSolution`,
      `${projectName}.getInstantLoan`,
      `${projectName}.bankingProducts`,
      `${projectName}.categorySelector`,
      `${projectName}.cardSection`,
      `${projectName}.uniqueCardsSection`,
      `${projectName}.comparePopUp`,
      `${projectName}.faqAccordion`,
      `${projectName}.keyFeatures`,
      `${projectName}.blogBanner`,
      `${projectName}.blogCard`,
      `${projectName}.blogTypeWithSlider`,
      `${projectName}.blogTypeWithGrid`,
      `${projectName}.docsNeeded`,
      `${projectName}.newsLetter`,
      `${projectName}.categorySlider`,
      `${projectName}.theBestThing`,
      `${projectName}.interestRateService`,
      `${projectName}.interestRateLeftDropDown`,
      `${projectName}.ineterestRateWhatsNew`,
      `${projectName}.blogCarousel`,
      `${projectName}.floatingCta`,
      `${projectName}.sideChamber`,
      `${projectName}.interestrateDropDownTabs`,
      `${projectName}.sharedropdown`,
      `${projectName}.hniContactUs`,
      `${projectName}.relationshipManager`,
      `${projectName}.hniNavigation`,
      `${projectName}.interestrateFaq`,
      `${projectName}.msmeBanner`,
      `${projectName}.interestratManAos`,
      `${projectName}.contactUsBanner`,
      `${projectName}.benifitsCard`,
      `${projectName}.contactusContact`,
      `${projectName}.csrParivartan`,
      `${projectName}.innerPdp`,
      `${projectName}.viewCompleteReport`,
      `${projectName}.csrInnerDistrictCards`,
      `${projectName}.supportLinks`,
      `${projectName}.grievanceRedressalDigitalBanner`,
      `${projectName}.bankingOmbudsman`,
      `${projectName}.grievanceProductDetails`,
      `${projectName}.emergencyServices`,
      `${projectName}.careForEmployeesWithoutSwiper`,
      `${projectName}.reportUnauthorized`,
      `${projectName}.aboutUsProfileDetails`,
      `${projectName}.seniorManagement`,
      `${projectName}.page404Banner`,
      `${projectName}.productRedirections`,
      `${projectName}.fullWidthPdfComponent`,
      `${projectName}.boardOfDirectorsCards`,
      `${projectName}.logoutSuccess`,
      `${projectName}.logoutRateExperience`,
      `${projectName}.reserveBankOmbudsman`,
      `${projectName}.nodalOfficer`,
      `${projectName}.logoImage`,
      `${projectName}.stockPrice`,
      `${projectName}.leadersHelm`,
      `${projectName}.whoWeAre`,
      `${projectName}.winningTeam`,
      `${projectName}.successStory`,
      `${projectName}.ourValues`,
      `${projectName}.investorRelation`,
      `${projectName}.otherInitiative`,
      `${projectName}.ruralDevelopment`,
      `${projectName}.ourCommitment`,
      `${projectName}.careersPopup`,
      `${projectName}.csrCommittee`,
      `${projectName}.ourPartners`,
      `${projectName}.gallery`,
      `${projectName}.employeeSuccessStories`,
      `${projectName}.awards`,
      `${projectName}.howWeHire`,
      `${projectName}.careersOpportunities`,
      `${projectName}.serviceOnline`,
      `${projectName}.additionalInfo`,
      `${projectName}.blogDetailsPrint`,
      `${projectName}.contactusRaiseDispute`,
      `${projectName}.diversityAndInclusion`,
      `${projectName}.linksWrap`,
      `${projectName}.customcontainer`,
      `${projectName}.blogDetail`,
      `${projectName}.blogHead`,
      `${projectName}.summary`,
      `${projectName}.relatedData`,
      `${projectName}.blogDetailsPrint`,
      `${projectName}.compareCardPrint`,
      `${projectName}.reportBox`,
      `${projectName}.mediaRoom`,
      `${projectName}.investor`,
      `${projectName}.investorTable`,
      `${projectName}.stakeholder`,
      `${projectName}.investorSignUp`,
      `${projectName}.impactReport`,
      `${projectName}.contactUsMedia`,
      `${projectName}.otherDisclosures`,
      `${projectName}.stateReports`,
      `${projectName}.invertorSocial`,
    ],
  },
  {
    name: "newHomePage",
    components: [
      "atYourService",
      "beSpokeProducts",
      "keepTabs",
      "curatedProducts",
      "wealthVideo"
    ],
  },

  {
    name : "dropOne",
    embed : [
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
      `${projectName}.howToSlider`,
      `${projectName}.bankingFastEasyReverse`,
      `${projectName}.growingWithTrustReverse`,
      `${projectName}.superFastAccessReverse`,
      `${projectName}.whatsNewReverse`,
      `${projectName}.fraudPatrolReverse`,
      `${projectName}.whatsNewSwiper`,
      `${projectName}.whatsNewCards`,
      `${projectName}.theBestThing`,
      `${projectName}.faqAccordion`,
      `${projectName}.cardSection`,
      `${projectName}.categorySelector`,
      `${projectName}.uniqueCardsSection`,
      `${projectName}.comparePopUp`,
      `${projectName}.testimonial`,
      `${projectName}.categoryCards`,
      `${projectName}.allCardSection`,
      `${projectName}.detailedAccordion`,
      `${projectName}.stickyNavwrap`,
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
      `${projectName}.compare-product-common`,
      `${projectName}.comparecard`, 
      `${projectName}.compareCardPrint`,
    ]
  },

  {
    name : "dropTwo",
    embed : [
      `${projectName}.categorySlider`,
      `${projectName}.blogBanner`,
      `${projectName}.blogCarousel`,
      `${projectName}.cardSlider`,
      `${projectName}.blogCard`,
      `${projectName}.blogTypeWithSlider`,
      `${projectName}.blogTypeWithGrid`,
      `${projectName}.newsLetter`,
      `${projectName}.linksWrap`,
      `${projectName}.customcontainer`,
      `${projectName}.summary`,
      `${projectName}.relatedData`,
      `${projectName}.blogDetailsPrint`,
      `${projectName}.customcontainer`,
      `${projectName}.blogDetail`,
      `${projectName}.blogHead`,
      `${projectName}.relatedData`,
      `${projectName}.blogDetailsPrint`,
      `${projectName}.housingLoanProducts`,
      `${projectName}.housingLoanCities`,
      `${projectName}.homeLoanBudget`,
      `${projectName}.formVisionReality`,
      `${projectName}.infographic`,
      `${projectName}.videoFaq`,
      `${projectName}.agriWhatsNew`,
      `${projectName}.kissanAccount`,
      `${projectName}.tradeCard`,
      `${projectName}.msmeSuperFastAccess`,
      `${projectName}.kisanDhan`,
      `${projectName}.agriPaymentMethod`,
      `${projectName}.agriBranchLocator`,
      `${projectName}.businessSolutions`,
      `${projectName}.msmeWhatsNew`,
      `${projectName}.msmeWhatsLooking`,
      `${projectName}.msmeBenefeat`,
      `${projectName}.msmeDukandar`,
      `${projectName}.globalTrade`,
      `${projectName}.msmeKamyabikikahaniyan`,
      `${projectName}.whyHdfcBank`,
      `${projectName}.forexSolution`,
      `${projectName}.nriCurrencyConverter`,
      `${projectName}.barRating`,
      `${projectName}.interestRateService`,
      `${projectName}.interestRateLeftDropDown`,
      `${projectName}.ineterestRateWhatsNew`,
      `${projectName}.floatingCta`,
      `${projectName}.interestrateDropDownTabs`,
      `${projectName}.sideChamber`,
      `${projectName}.viewRates`,
      `${projectName}.sharedropdown`,
      `${projectName}.interestrateFaq`,
      `${projectName}.interestratManAos`,
      `${projectName}.floatingCta`,
      `${projectName}.hniNavigation`, 
      `${projectName}.hniContactUs`, 
      `${projectName}.relationshipManager`,
    ]
  },

  {
    name : "thirdDrop",
    embed : [
      `${projectName}.serviceOnline`,
      `${projectName}.employeeSuccessStories`,
      `${projectName}.awards`,
      `${projectName}.careForEmployees`,
      `${projectName}.diversityAndInclusion`,
      `${projectName}.socialImpact`,
      `${projectName}.careersOpportunities`,
      `${projectName}.howWeHire`,
      `${projectName}.careerStickyWrap`,
      `${projectName}.ourCommitment`,
      `${projectName}.investorTable`,
      `${projectName}.stateReports`,
      `${projectName}.csrCommittee`,
      `${projectName}.ourPartners`,
      `${projectName}.ruralDevelopment`,
      `${projectName}.csrParivartan`,
      `${projectName}.viewCompleteReport`,
      `${projectName}.csrInnerDistrictCards`,
      `${projectName}.page404Banner`,
      `${projectName}.whoWeAre`,
      `${projectName}.ourValues`,
      `${projectName}.leadersHelm`,
      `${projectName}.winningTeam`,
      `${projectName}.ourBusiness`,
      `${projectName}.successStory`,
      `${projectName}.investorRelation`,
      `${projectName}.contactusRaiseDispute`,
      `${projectName}.mediaRoom`,
      `${projectName}.logoImage`,
      `${projectName}.supportLinks`,
      `${projectName}.grievanceRedressalDigitalBanner`,
      `${projectName}.bankingOmbudsman`,
      `${projectName}.grievanceProductDetails`,
      `${projectName}.careForEmployeesWithoutSwiper`,
      `${projectName}.reportUnauthorized`,
      `${projectName}.grievanceRedressalOfficer`,
      `${projectName}.aboutUsProfileDetails`,
      `${projectName}.boardOfDirectorsCards`,
      `${projectName}.logoutSuccess`,
      `${projectName}.logoutRateExperience`,
      `${projectName}.nodalOfficer`,
      `${projectName}.reserveBankOmbudsman`,
      `${projectName}.seniorManagement`,
      `${projectName}.fullWidthPdfComponent`,
      `${projectName}.productRedirections`,
      `${projectName}.emergencyServices`,
      `${projectName}.additionalInfo`,
      `${projectName}.contactUsBanner`,
      `${projectName}.stockPrice`,
      `${projectName}.stakeholder`,
      `${projectName}.investor`,
    ]
  },
  {
    name: "branchLocator",
    components: ["locateUsCards"],
    embed: [
       `${projectName}.formVisionReality`,
       `${projectName}.contactusRaiseDispute`,
    ],
  },
  {
    name: "branchLocatorDetail",
    components: ["detailCard","galleryBox","branchAboutBanner","ratingandOtherOption","nearbyCard","socialTimeLine"],
    embed: [
       `${projectName}.detailedAccordion`,
       `${projectName}.locateUsCards`,
       `${projectName}.kissanAccount`,
       `${projectName}.benifitsCard`,
       `${projectName}.imageWithInfo`,
       `${projectName}.careerStickyWrap`,
    ],

  },
  {
    name: "branchLocatorDetailOptimize",
    embed: [
       `${projectName}.locateUsCards`,
       `${projectName}.detailCard`,
       `${projectName}.nearbyCard`,
       `${projectName}.benifitsCard`,
       `${projectName}.careerStickyWrap`,
    ],
  },

];

const libsArr = [];
generateClibs(libsArr, libsBaseConfig, ...cliArray);

// Config for `aem-clientlib-generator`
module.exports = {
  context: BUILD_DIR,
  clientLibRoot: CLIENTLIB_DIR,
  libs: libsArr,
};
