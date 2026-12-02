import { Client } from "../interfaces/client.interface";

const dwpPensionCreditHousingBenefit: Client = {
  clientId: {
    production: "BpXX_-K6fIu5arrpmFap1TGPHVk",
    integration: "BpXX_-K6fIu5arrpmFap1TGPHVk",
    nonProduction: "dwpPensionCreditHousingBenefit",
  },
  isAvailableInWelsh: false,
  showInAccounts: true,
  showInServices: false,
  showInActivityHistory: true,
  showInDeleteAccount: true,
  showInSearchableList: false,
  translations: {
    en: {
      header: "Apply for Pension Credit and Housing Benefit",
      description: "Start or continue an application for Pension Credit and Housing Benefit.",
      linkText: "Go to your Apply for Pension Credit and Housing Benefit account",
      linkUrl: "https://www.apply-for-pension-credit-and-housing-benefit.dwp.gov.uk/apply/task-list",
    },
  },
  isOffboarded: false,
};

export default dwpPensionCreditHousingBenefit;
