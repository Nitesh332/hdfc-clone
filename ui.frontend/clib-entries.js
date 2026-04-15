
const SOURCE_ROOT = __dirname + "/src/main/webpack";

const commonComponents = {
  header: SOURCE_ROOT + "/clientlibs/common/components/header/main.ts",
  lozad: SOURCE_ROOT + "/clientlibs/common/components/lozad/main.ts",
  swiper: SOURCE_ROOT + "/clientlibs/common/components/swiper/main.ts",
  breadcrumbV2:
    SOURCE_ROOT + "/clientlibs/common/components/breadcrumbV2/main.ts",
  offersTab: SOURCE_ROOT + "/clientlibs/common/components/offersTab/main.ts",
  footer: SOURCE_ROOT + "/clientlibs/common/components/footer/main.ts",
  aos: SOURCE_ROOT + "/clientlibs/common/components/aos/main.ts",
  aria: SOURCE_ROOT + "/clientlibs/common/components/aria/main.ts",
  buttonWithColors:
    SOURCE_ROOT +
    "/clientlibs/common/components/extendedCore/buttonWithColors/main.ts",
  teaserWithPicture:
    SOURCE_ROOT +
    "/clientlibs/common/components/extendedCore/teaserWithPicture/main.ts",
  extendedText:
    SOURCE_ROOT +
    "/clientlibs/common/components/extendedCore/extendedText/main.ts",
  tabsWithIcon:
    SOURCE_ROOT +
    "/clientlibs/common/components/extendedCore/tabsWithIcon/main.ts",
    extendedContainer:
    SOURCE_ROOT +
    "/clientlibs/common/components/extendedCore/container/main.ts",
  audioPopup: SOURCE_ROOT + "/clientlibs/common/components/audioPopup/main.ts",
    
};

const homepageComponents = {
  heroBanner:
    SOURCE_ROOT + "/clientlibs/homepage/components/heroBanner/main.ts",
  teaserWithImage:
    SOURCE_ROOT + "/clientlibs/homepage/components/teaserWithImage/main.ts",
  neverMissDeals:
    SOURCE_ROOT + "/clientlibs/homepage/components/neverMissDeals/main.ts",
  growingWithTrust:
    SOURCE_ROOT + "/clientlibs/homepage/components/growingWithTrust/main.ts",
  superFastAccess:
    SOURCE_ROOT + "/clientlibs/homepage/components/superFastAccess/main.ts",
  whatsNew: SOURCE_ROOT + "/clientlibs/homepage/components/whatsNew/main.ts",
  parivartanComponent:
    SOURCE_ROOT + "/clientlibs/homepage/components/parivartanComponent/main.ts",
  bankingProducts:
    SOURCE_ROOT + "/clientlibs/homepage/components/bankingProducts/main.ts",
  bankingFastEasy:
    SOURCE_ROOT + "/clientlibs/homepage/components/bankingFastEasy/main.ts",
  needHelp: SOURCE_ROOT + "/clientlibs/homepage/components/needHelp/main.ts",
  calulatorTabs:
    SOURCE_ROOT + "/clientlibs/homepage/components/calulatorTabs/main.ts",
  betterMoneyChoice:
    SOURCE_ROOT + "/clientlibs/homepage/components/betterMoneyChoice/main.ts",
  bannerSearch:
    SOURCE_ROOT + "/clientlibs/common/components/bannerSearch/main.ts",
  howToSlider:
    SOURCE_ROOT + "/clientlibs/homepage/components/howToSlider/main.ts",
};

const categoryListingComponent = {
  categoryCards:
    SOURCE_ROOT +
    "/clientlibs/categoryListing/components/categoryCards/main.ts",
  detailedAccordion:
    SOURCE_ROOT +
    "/clientlibs/categoryListing/components/detailedAccordion/main.ts",
  allCardSection:
    SOURCE_ROOT +
    "/clientlibs/categoryListing/components/allCardSection/main.ts",
  stickyNavwrap:
    SOURCE_ROOT +
    "/clientlibs/categoryListing/components/stickyNavwrap/main.ts",
};

const compareComponent = {
  comparecard:
    SOURCE_ROOT + "/clientlibs/compare/components/comparecard/main.ts",
};

const categoryComponent = {
  whatsNewSwiper:
    SOURCE_ROOT + "/clientlibs/category/components/whatsNewSwiper/main.ts",
  whatsNewCards:
    SOURCE_ROOT + "/clientlibs/category/components/whatsNewCards/main.ts",
  faqAccordion:
    SOURCE_ROOT + "/clientlibs/category/components/faqAccordion/main.ts",
  uniqueCardsSection:
    SOURCE_ROOT + "/clientlibs/category/components/uniqueCardsSection/main.ts",
  categorySelector:
    SOURCE_ROOT + "/clientlibs/category/components/categorySelector/main.ts",
  categorySuggestions:
    SOURCE_ROOT + "/clientlibs/category/components/categorySuggestions/main.ts",
  theBestThing:
    SOURCE_ROOT + "/clientlibs/category/components/theBestThing/main.ts",
  comparePopUp:
    SOURCE_ROOT + "/clientlibs/category/components/comparePopUp/main.ts",
  testimonial:
    SOURCE_ROOT + "/clientlibs/category/components/testimonial/main.ts",
};

const productDetailsPageComponents = {
  imageWithInfo:
    SOURCE_ROOT + "/clientlibs/productDetails/components/imageWithInfo/main.ts",
  benifitsCard:
    SOURCE_ROOT + "/clientlibs/productDetails/components/benifitsCard/main.ts",
  keyFeatures:
    SOURCE_ROOT + "/clientlibs/productDetails/components/keyFeatures/main.ts",
  videoModal:
    SOURCE_ROOT + "/clientlibs/productDetails/components/videoModal/main.ts",
  docsNeeded:
    SOURCE_ROOT + "/clientlibs/productDetails/components/docsNeeded/main.ts",
  getInstantLoan:
    SOURCE_ROOT +
    "/clientlibs/productDetails/components/getInstantLoan/main.ts",
  storybox:
    SOURCE_ROOT + "/clientlibs/productDetails/components/storybox/main.ts",
  benefitOffer:
    SOURCE_ROOT + "/clientlibs/productDetails/components/benefitOffer/main.ts",
  productOffer:
    SOURCE_ROOT + "/clientlibs/productDetails/components/productOffer/main.ts",
  adsBlock:
    SOURCE_ROOT + "/clientlibs/productDetails/components/adsBlock/main.ts",
  innerPdp:
    SOURCE_ROOT + "/clientlibs/productDetails/components/innerPdp/main.ts",
};

const homepageReverseComponents = {
  bankingFastEasyReverse:
    SOURCE_ROOT +
    "/clientlibs/homepageReverse/components/bankingFastEasyReverse/main.ts",
  fraudPatrolReverse:
    SOURCE_ROOT +
    "/clientlibs/homepageReverse/components/fraudPatrolReverse/main.ts",
  growingWithTrustReverse:
    SOURCE_ROOT +
    "/clientlibs/homepageReverse/components/growingWithTrustReverse/main.ts",
  superFastAccessReverse:
    SOURCE_ROOT +
    "/clientlibs/homepageReverse/components/superFastAccessReverse/main.ts",
  whatsNewReverse:
    SOURCE_ROOT +
    "/clientlibs/homepageReverse/components/whatsNewReverse/main.ts",
};

const productCategoryComponents = {
  housingLoanProducts:
    SOURCE_ROOT +
    "/clientlibs/productCategory/components/housingLoanProducts/main.ts",
  HousingLoanInterestRates:
    SOURCE_ROOT +
    "/clientlibs/productCategory/components/HousingLoanInterestRates/main.ts",
  formVisionReality:
    SOURCE_ROOT +
    "/clientlibs/productCategory/components/formVisionReality/main.ts",
  housingLoanCities:
    SOURCE_ROOT +
    "/clientlibs/productCategory/components/housingLoanCities/main.ts",
  bannerContent:
    SOURCE_ROOT +
    "/clientlibs/productCategory/components/bannerContent/main.ts",
  homeLoanBudget:
    SOURCE_ROOT +
    "/clientlibs/productCategory/components/homeLoanBudget/main.ts",
  videoFaq:
    SOURCE_ROOT + "/clientlibs/productCategory/components/videoFaq/main.ts",
  infographic:
    SOURCE_ROOT + "/clientlibs/productCategory/components/infographic/main.ts",
};

const interestRatePage = {
  interestRateService:
    SOURCE_ROOT +
    "/clientlibs/interestRate/components/interestRateService/main.ts",
  interestRateLeftDropDown:
    SOURCE_ROOT +
    "/clientlibs/interestRate/components/interestRateLeftDropDown/main.ts",
  ineterestRateWhatsNew:
    SOURCE_ROOT +
    "/clientlibs/interestRate/components/ineterestRateWhatsNew/main.ts",
  floatingCta:
    SOURCE_ROOT + "/clientlibs/interestRate/components/floatingCta/main.ts",
  interestrateDropDownTabs:
    SOURCE_ROOT +
    "/clientlibs/interestRate/components/interestrateDropDownTabs/main.ts",
  sideChamber:
    SOURCE_ROOT + "/clientlibs/interestRate/components/sideChamber/main.ts",
  viewRates:
    SOURCE_ROOT + "/clientlibs/interestRate/components/viewRates/main.ts",
  sharedropdown:
    SOURCE_ROOT + "/clientlibs/interestRate/components/sharedropdown/main.ts",
  interestrateFaq:
    SOURCE_ROOT + "/clientlibs/interestRate/components/interestrateFaq/main.ts",
  interestratManAos:
    SOURCE_ROOT +
    "/clientlibs/interestRate/components/interestratManAos/main.ts",
};
const hniComponents = {
  hniContactUs: SOURCE_ROOT + "/clientlibs/hni/components/hniContactUs/main.ts",
  hniNavigation:
    SOURCE_ROOT + "/clientlibs/hni/components/hniNavigation/main.ts",
  relationshipManager:
    SOURCE_ROOT + "/clientlibs/hni/components/relationshipManager/main.ts",
};

const betterBlogListingComponents = {
  categorySlider:
    SOURCE_ROOT +
    "/clientlibs/betterBlogListing/components/categorySlider/main.ts",
  cardSlider:
    SOURCE_ROOT + "/clientlibs/betterBlogListing/components/cardSlider/main.ts",
  blogCard:
    SOURCE_ROOT + "/clientlibs/betterBlogListing/components/blogCard/main.ts",
  blogBanner:
    SOURCE_ROOT + "/clientlibs/betterBlogListing/components/blogBanner/main.ts",
  blogCarousel:
    SOURCE_ROOT +
    "/clientlibs/betterBlogListing/components/blogCarousel/main.ts",
  blogTypeWithSlider:
    SOURCE_ROOT +
    "/clientlibs/betterBlogListing/components/blogTypeWithSlider/main.ts",
  blogTypeWithGrid:
    SOURCE_ROOT +
    "/clientlibs/betterBlogListing/components/blogTypeWithGrid/main.ts",
  newsLetter:
    SOURCE_ROOT + "/clientlibs/betterBlogListing/components/newsLetter/main.ts",
};

const blogDetailsComponent = {
  linksWrap:
    SOURCE_ROOT + "/clientlibs/blogDetails/components/linksWrap/main.ts",
  customcontainer:
    SOURCE_ROOT + "/clientlibs/blogDetails/components/customcontainer/main.ts",
  blogDetail:
    SOURCE_ROOT + "/clientlibs/blogDetails/components/blogDetail/main.ts",
  relatedData:
    SOURCE_ROOT + "/clientlibs/blogDetails/components/relatedData/main.ts",
  blogHead: SOURCE_ROOT + "/clientlibs/blogDetails/components/blogHead/main.ts",
  summary: SOURCE_ROOT + "/clientlibs/blogDetails/components/summary/main.ts",
  blogDetailsPrint:
    SOURCE_ROOT + "/clientlibs/blogDetails/components/blogDetailsPrint/main.ts",
  contactusRaiseDispute:
    SOURCE_ROOT +
    "/clientlibs/blogDetails/components/contactusRaiseDispute/main.ts",
};
const blogDetailsPrint = {
  blogDetailsPrint:
    SOURCE_ROOT + "/clientlibs/blogDetails/components/blogDetailsPrint/main.ts",
};

const compareCardPrint = {
  compareCardPrint:
    SOURCE_ROOT + "/clientlibs/compare/components/compareCardPrint/main.ts",
};

const userSegmentComponents = {
  lookingForCard:
    SOURCE_ROOT + "/clientlibs/userSegment/components/lookingForCard/main.ts",
  tradeCard:
    SOURCE_ROOT + "/clientlibs/userSegment/components/tradeCard/main.ts",
  msmeBanner:
    SOURCE_ROOT + "/clientlibs/userSegment/components/msmeBanner/main.ts",
  msmeWhatslooking:
    SOURCE_ROOT + "/clientlibs/userSegment/components/msmeWhatslooking/main.ts",
  msmeBenefeat:
    SOURCE_ROOT + "/clientlibs/userSegment/components/msmeBenefeat/main.ts",
  msmeKamyabikikahaniyan:
    SOURCE_ROOT +
    "/clientlibs/userSegment/components/msmeKamyabikikahaniyan/main.ts",
  agriWhatsNew:
    SOURCE_ROOT + "/clientlibs/userSegment/components/agriWhatsNew/main.ts",
  agritheBestThing:
    SOURCE_ROOT + "/clientlibs/userSegment/components/agritheBestThing/main.ts",
  agriBranchLocator:
    SOURCE_ROOT +
    "/clientlibs/userSegment/components/agriBranchLocator/main.ts",
  agriPaymentMethod:
    SOURCE_ROOT +
    "/clientlibs/userSegment/components/agriPaymentMethod/main.ts",
  kisanDhan:
    SOURCE_ROOT + "/clientlibs/userSegment/components/kisanDhan/main.ts",
  businessSolutions:
    SOURCE_ROOT +
    "/clientlibs/userSegment/components/businessSolutions/main.ts",
  whyHdfcBank:
    SOURCE_ROOT + "/clientlibs/userSegment/components/whyHdfcBank/main.ts",
  msmeWhatsNew:
    SOURCE_ROOT + "/clientlibs/userSegment/components/msmeWhatsNew/main.ts",
  globalTrade:
    SOURCE_ROOT + "/clientlibs/userSegment/components/globalTrade/main.ts",
  kissanAccount:
    SOURCE_ROOT + "/clientlibs/userSegment/components/kissanAccount/main.ts",
  msmeSuperfastAccess:
    SOURCE_ROOT +
    "/clientlibs/userSegment/components/msmeSuperfastAccess/main.ts",
  msmeDukandar:
    SOURCE_ROOT + "/clientlibs/userSegment/components/msmeDukandar/main.ts",
  forexSolution:
    SOURCE_ROOT + "/clientlibs/userSegment/components/forexSolution/main.ts",
  nriCurrencyConverter:
    SOURCE_ROOT +
    "/clientlibs/userSegment/components/nriCurrencyConverter/main.ts",
  barRating:
    SOURCE_ROOT + "/clientlibs/userSegment/components/barRating/main.ts",
};

const careersComponents = {
  careerStickyWrap:
    SOURCE_ROOT + "/clientlibs/careers/components/careerStickyWrap/main.ts",
  awards: SOURCE_ROOT + "/clientlibs/careers/components/awards/main.ts",
  diversityAndInclusion:
    SOURCE_ROOT +
    "/clientlibs/careers/components/diversityAndInclusion/main.ts",
  gallery:
   SOURCE_ROOT + "/clientlibs/careers/components/gallery/main.ts",
  howWeHire: 
   SOURCE_ROOT + "/clientlibs/careers/components/howWeHire/main.ts",
  careersOpportunities:
    SOURCE_ROOT + "/clientlibs/careers/components/careersOpportunities/main.ts",
  socialImpact:
    SOURCE_ROOT + "/clientlibs/careers/components/socialImpact/main.ts",
  careForEmployees:
    SOURCE_ROOT + "/clientlibs/careers/components/careForEmployees/main.ts",
  contactUsBanner:
    SOURCE_ROOT + "/clientlibs/careers/components/contactUsBanner/main.ts",
  ourPartners: 
    SOURCE_ROOT + "/clientlibs/careers/components/ourPartners/main.ts",
  employeeSuccessStories:
    SOURCE_ROOT + "/clientlibs/careers/components/employeeSuccessStories/main.ts",
};

const csrComponents = {
  ruralDevelopment:
    SOURCE_ROOT + "/clientlibs/csr/components/ruraldevelopment/main.ts",
  otherInitiative:
    SOURCE_ROOT + "/clientlibs/csr/components/otherInitiative/main.ts",
  csrCommittee: SOURCE_ROOT + "/clientlibs/csr/components/csrCommittee/main.ts",
  ourPartners: SOURCE_ROOT + "/clientlibs/csr/components/ourPartners/main.ts",
  ourCommitment: SOURCE_ROOT + "/clientlibs/csr/components/ourCommitment/main.ts",
  otherDisclosures: SOURCE_ROOT + "/clientlibs/csr/components/otherDisclosures/main.ts",
  invertorSocial: SOURCE_ROOT + "/clientlibs/csr/components/invertorSocial/main.ts",
  impactReport: SOURCE_ROOT + "/clientlibs/csr/components/impactReport/main.ts",
  stateReports: SOURCE_ROOT + "/clientlibs/csr/components/stateReports/main.ts",
};

const contactUsComponents = {
  serviceOnline:
    SOURCE_ROOT + "/clientlibs/contactUs/components/serviceOnline/main.ts",
  additionalInfo:
    SOURCE_ROOT + "/clientlibs/contactUs/components/additionalInfo/main.ts",
    careersPopup:
    SOURCE_ROOT + "/clientlibs/contactUs/components/careersPopup/main.ts",
};

const aboutUsComponents = {
  leadersHelm:
    SOURCE_ROOT + "/clientlibs/aboutUs/components/leadersHelm/main.ts",
  whoWeAre: SOURCE_ROOT + "/clientlibs/aboutUs/components/whoWeAre/main.ts",
  winningTeam:
    SOURCE_ROOT + "/clientlibs/aboutUs/components/winningTeam/main.ts",
  ourValues: SOURCE_ROOT + "/clientlibs/aboutUs/components/ourValues/main.ts",
  ourBusiness: SOURCE_ROOT + "/clientlibs/aboutUs/components/ourBusiness/main.ts",
  investorRelation: SOURCE_ROOT + "/clientlibs/aboutUs/components/investorRelation/main.ts",
  successStory: SOURCE_ROOT + "/clientlibs/aboutUs/components/successStory/main.ts",
};

const csrInnerComponents = {
  csrParivartan:
    SOURCE_ROOT + "/clientlibs/csrInner/components/csrParivartan/main.ts",
  viewCompleteReport:
    SOURCE_ROOT + "/clientlibs/csrInner/components/viewCompleteReport/main.ts",
  csrInnerDistrictCards:
    SOURCE_ROOT +
    "/clientlibs/csrInner/components/csrInnerDistrictCards/main.ts",
};

const otherSupportsComponent = {
  supportLinks: SOURCE_ROOT + '/clientlibs/otherSupports/components/supportsLinks/main.ts',
  grievanceRedressalDigitalBanner: SOURCE_ROOT + '/clientlibs/otherSupports/components/grievanceRedressalDigitalBanner/main.ts',
  bankingOmbudsman: SOURCE_ROOT + '/clientlibs/otherSupports/components/bankingOmbudsman/main.ts',
  grievanceProductDetails: SOURCE_ROOT + '/clientlibs/otherSupports/components/grievanceProductDetails/main.ts',
  emergencyServices: SOURCE_ROOT + '/clientlibs/otherSupports/components/emergencyServices/main.ts',
  logoutSuccess: SOURCE_ROOT + '/clientlibs/otherSupports/components/logoutSuccess/main.ts',
  logoutRateExperience: SOURCE_ROOT + '/clientlibs/otherSupports/components/logoutRateExperience/main.ts',
  reportUnauthorized: SOURCE_ROOT + '/clientlibs/otherSupports/components/reportUnauthorized/main.ts',
  grievanceRedressalOfficer: SOURCE_ROOT + '/clientlibs/otherSupports/components/grievanceRedressalOfficer/main.ts',
  logoImage: SOURCE_ROOT + '/clientlibs/otherSupports/components/logoImage/main.ts',
  aboutUsProfileDetails: SOURCE_ROOT + '/clientlibs/otherSupports/components/aboutUsProfileDetails/main.ts',
  boardOfDirectorsCards: SOURCE_ROOT + '/clientlibs/otherSupports/components/boardOfDirectorsCards/main.ts',
  nodalOfficer: SOURCE_ROOT + '/clientlibs/otherSupports/components/nodalOfficer/main.ts',
  reserveBankOmbudsman: SOURCE_ROOT + '/clientlibs/otherSupports/components/reserveBankOmbudsman/main.ts',
  productRedirections: SOURCE_ROOT + "/clientlibs/otherSupports/components/productRedirections/main.ts",
  reportBox:SOURCE_ROOT + '/clientlibs/otherSupports/components/reportBox/main.ts',
  mediaRoom: SOURCE_ROOT + "/clientlibs/otherSupports/components/mediaRoom/main.ts",
  investorTable: SOURCE_ROOT + "/clientlibs/otherSupports/components/investorTable/main.ts",
  investor: SOURCE_ROOT + "/clientlibs/otherSupports/components/investor/main.ts",
  seniorManagement: SOURCE_ROOT + '/clientlibs/otherSupports/components/seniorManagement/main.ts',
  fullWidthPdfComponent : SOURCE_ROOT + '/clientlibs/otherSupports/components/fullWidthPdfComponent/main.ts',
  page404Banner: SOURCE_ROOT + "/clientlibs/otherSupports/components/page404Banner/main.ts",
  investorSignUp:SOURCE_ROOT + "/clientlibs/otherSupports/components/investorSignUp/main.ts",
  stockPrice: SOURCE_ROOT + "/clientlibs/otherSupports/components/stockPrice/main.ts",
  contactUsMedia: SOURCE_ROOT + "/clientlibs/otherSupports/components/contactUsMedia/main.ts",
  stakeholder: SOURCE_ROOT + "/clientlibs/otherSupports/components/stakeholder/main.ts",
}

const calcultorComponents = {
  loanAgainstProperty: SOURCE_ROOT + "/clientlibs/calculators/components/loanAgainstProperty/main.ts",
  personalLoanCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/personalLoanCalculator/main.ts",
  homeLoanCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/homeLoanCalculator/main.ts",
  twoWheelerLoanEmi: SOURCE_ROOT + "/clientlibs/calculators/components/twoWheelerLoanEmi/main.ts",
  superBikeLoanEmi: SOURCE_ROOT + "/clientlibs/calculators/components/superBikeLoanEmi/main.ts",
  sipCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/sipCalculator/main.ts",
  loanAgainstCarEmi: SOURCE_ROOT + "/clientlibs/calculators/components/loanAgainstCarEmi/main.ts",
  tractorLoanEmi: SOURCE_ROOT + "/clientlibs/calculators/components/tractorLoanEmi/main.ts",
  newCarLoan: SOURCE_ROOT + "/clientlibs/calculators/components/newCarLoan/main.ts",
  preOwnedCarLoanCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/preOwnedCarLoanCalculator/main.ts",
  goldLoanEligibilityCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/goldLoanEligibilityCalculator/main.ts",
  homeLoanAffordabilityCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/homeLoanAffordabilityCalculator/main.ts",
  homeLoanRefinanceCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/homeLoanRefinanceCalculator/main.ts",
  eligibilityHomeLoanCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/eligibilityHomeLoanCalculator/main.ts",
  recurringDepositCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/recurringDepositCalculator/main.ts",
  fixedDeposit: SOURCE_ROOT + "/clientlibs/calculators/components/fixedDeposit/main.ts",
  tataNeuInfinity: SOURCE_ROOT + "/clientlibs/calculators/components/tataNeuInfinity/main.ts",
  tataNeuLoanCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/tataNeuLoanCalculator/main.ts",
  regaliaGoldLoan: SOURCE_ROOT + "/clientlibs/calculators/components/regaliaGoldLoan/main.ts",
  moneybackMillenniaCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/moneybackMillenniaCalculator/main.ts",
  bizFirst: SOURCE_ROOT + "/clientlibs/calculators/components/bizFirst/main.ts",
  swiggyCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/swiggyCalculator/main.ts",
  shopperStopBlackCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/shopperStopBlackCalculator/main.ts",
  shopeersStopMassCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/shopeersStopMassCalculator/main.ts",
  upiRupayCreditCardSavingsCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/upiRupayCreditCardSavingsCalculator/main.ts",
  businessDebitCard: SOURCE_ROOT + "/clientlibs/calculators/components/businessDebitCard/main.ts",
  bizGrow: SOURCE_ROOT + "/clientlibs/calculators/components/bizGrow/main.ts",
  bizPowerCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/bizPower/main.ts",
  marriottBonvoySavingsCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/marriottBonvoySavingsCalculator/main.ts",
  dinersBlackMetalCreditCardCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/dinersBlackMetalCreditCardCalculator/main.ts",
  moneybackDebitCardCashbackCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/moneybackDebitCardCashbackCalculator/main.ts",
  overdraftCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/overdraftCalculator/main.ts",
  cashCreditCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/cashCredit/main.ts",
  millenniaCreditCardCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/millenniaDebitCard/main.ts",
  workingCapitalCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/workingCapitalCalculator/main.ts",
  ssyCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/ssy/main.ts",
  ppfCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/ppfCalculator/main.ts",
  platinumDebitCard: SOURCE_ROOT + "/clientlibs/calculators/components/platinumDebitCard/main.ts",
  businessCreditCardCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/businessDebitCard/main.ts",
  moneybackDebitCardCashbackCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/moneybackDebitCardCashbackCalculator/main.ts",
  goldLoanEmiCalc: SOURCE_ROOT + "/clientlibs/calculators/components/goldEmiLoanCalc/main.ts",
  irctcCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/irctcCalculator/main.ts",
  electricVehicle: SOURCE_ROOT + "/clientlibs/calculators/components/electricVehicle/main.ts",
  millenniaDebitCardCalc: SOURCE_ROOT + "/clientlibs/calculators/components/millenniaDebitCard/main.ts",
  womenDebitCard: SOURCE_ROOT + "/clientlibs/calculators/components/womenDebitCard/main.ts",
  millenniaDebitCard: SOURCE_ROOT + "/clientlibs/calculators/components/millenniaDebitCard/main.ts",
  womenDebitCard: SOURCE_ROOT + "/clientlibs/calculators/components/womenDebitCard/main.ts",
  ambCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/amb/main.ts",
  creditCardEasyEmiCalc: SOURCE_ROOT + "/clientlibs/calculators/components/creditCardEasyEmiCalculator/main.ts",
  debitCardEasyEmiCalc: SOURCE_ROOT + "/clientlibs/calculators/components/debitCardEasyEmiCalculator/main.ts",
  ambCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/amb/main.ts",
  aprCalculator: SOURCE_ROOT + "/clientlibs/calculators/components/apr/main.ts",
}
  
const StickyBarComponents = {
  stickyBar: SOURCE_ROOT + "/clientlibs/global/components/stickyBar/main.ts",
  productSticky: SOURCE_ROOT + "/clientlibs/global/components/productSticky/main.ts",
}
const branchLocaterComponents = {
    locateUsCards: SOURCE_ROOT + "/clientlibs/branchLocator/components/locateUsCards/main.ts",
    detailCard: SOURCE_ROOT + "/clientlibs/branchLocator/components/detailCard/main.ts",
    galleryBox: SOURCE_ROOT + "/clientlibs/branchLocator/components/galleryBox/main.ts",
    branchAboutBanner: SOURCE_ROOT + "/clientlibs/branchLocator/components/branchAboutBanner/main.ts",
    nearbyCard: SOURCE_ROOT + "/clientlibs/branchLocator/components/nearbyCard/main.ts",
    ratingandOtherOption: SOURCE_ROOT + "/clientlibs/branchLocator/components/ratingandOtherOption/main.ts",
    socialTimeLine: SOURCE_ROOT + "/clientlibs/branchLocator/components/socialTimeLine/main.ts",
}

const newHomePageComponents = {
  atYourService: SOURCE_ROOT + "/clientlibs/newHomePage/components/atYourService/main.ts",
  beSpokeProducts: SOURCE_ROOT + "/clientlibs/newHomePage/components/beSpokeProducts/main.ts",
  keepTabs: SOURCE_ROOT + "/clientlibs/newHomePage/components/keepTabs/main.ts",
  curatedProducts: SOURCE_ROOT + "/clientlibs/newHomePage/components/curatedProducts/main.ts",
  wealthVideo: SOURCE_ROOT + "/clientlibs/newHomePage/components/wealthVideo/main.ts",
}

const templateEntries = {
  site: SOURCE_ROOT + "/site/main.ts",
  common: SOURCE_ROOT + "/clientlibs/common/main.ts",
  ...commonComponents,
  global: SOURCE_ROOT + "/clientlibs/global/main.ts" ,
  ...StickyBarComponents,
  adobeDatalayer: SOURCE_ROOT + "/clientlibs/adobeDatalayer/main.ts",
  mobileWidget: SOURCE_ROOT + "/clientlibs/mobileWidget/main.ts",
  homepage: SOURCE_ROOT + "/clientlibs/homepage/main.ts",
  ...homepageComponents,
  homepageSeo: SOURCE_ROOT + "/clientlibs/homepage/main.ts",
  productDetails: SOURCE_ROOT + "/clientlibs/productDetails/main.ts",
  ...productDetailsPageComponents,
  categoryLisiting: SOURCE_ROOT + "/clientlibs/categoryListing/main.ts",
  ...categoryListingComponent,
  category: SOURCE_ROOT + "/clientlibs/category/main.ts",
  ...categoryComponent,
  homepageReverse: SOURCE_ROOT + "/clientlibs/homepageReverse/main.ts",
  ...homepageReverseComponents,
  compare: SOURCE_ROOT + "/clientlibs/compare/main.ts",
  ...compareComponent,
  base: SOURCE_ROOT + "/base/main.ts",
  productCategory: SOURCE_ROOT + "/clientlibs/productCategory/main.ts",
  ...productCategoryComponents,
  interestRate: SOURCE_ROOT + "/clientlibs/interestRate/main.ts",
  ...interestRatePage,
  hni: SOURCE_ROOT + "/clientlibs/hni/main.ts",
  ...hniComponents,
  betterBlogListing: SOURCE_ROOT + "/clientlibs/betterBlogListing/main.ts",
  ...betterBlogListingComponents,
  blogDetails: SOURCE_ROOT + "/clientlibs/blogDetails/main.ts",
  ...blogDetailsComponent,
  blogDetailsPrint:
    SOURCE_ROOT + "/clientlibs/blogDetails/blogDetailsPrint/main.ts",
  ...blogDetailsPrint,
  compareCardPrint:
    SOURCE_ROOT + "/clientlibs/compare/compareCardPrint/main.ts",
  ...compareCardPrint,
  userSegmentComponents: SOURCE_ROOT + "/clientlibs/userSegment/main.ts",
  ...userSegmentComponents,
  careers: SOURCE_ROOT + "/clientlibs/careers/main.ts",
  ...careersComponents,
  csrInvestors: SOURCE_ROOT + "/clientlibs/csr/main.ts",
  ...csrComponents,
  contactUs: SOURCE_ROOT + "/clientlibs/contactUs/main.ts",
  ...contactUsComponents,
  aboutUs: SOURCE_ROOT + "/clientlibs/aboutUs/main.ts",
  ...aboutUsComponents,
  csrInner: SOURCE_ROOT + "/clientlibs/csrInner/main.ts",
  ...csrInnerComponents,
  otherSupports: SOURCE_ROOT + "/clientlibs/otherSupports/main.ts",
  ...otherSupportsComponent,
  calculators: SOURCE_ROOT + "/clientlibs/calculators/main.ts", ...calcultorComponents,
  commonCalculator: SOURCE_ROOT + "/clientlibs/calculators/main.ts",
  sitemap : SOURCE_ROOT + "/clientlibs/sitemap/main.ts",
  seoXfComponent : SOURCE_ROOT + "/clientlibs/calculatorXf/main.ts",
  accessibility : SOURCE_ROOT + "/clientlibs/accessibility/main.ts",
  compareCommon : SOURCE_ROOT + "/clientlibs/compareCommon/main.ts" ,
  compareZoom : SOURCE_ROOT + "/clientlibs/compareZoom/main.ts",
  accessibility : SOURCE_ROOT + "/clientlibs/accessibility/main.ts",
  branchLocator : SOURCE_ROOT + "/clientlibs/branchLocator/main.ts", ...branchLocaterComponents,
   newHomePage : SOURCE_ROOT + "/clientlibs/newHomePage/main.ts",
  ...newHomePageComponents,
};


module.exports = { templateEntries };
