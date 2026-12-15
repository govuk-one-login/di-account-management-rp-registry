import { Client } from "../interfaces/client.interface";

const mhclgRegisterYourRentalProperty: Client = {
  clientId: {
    production: "a18vxcxUbW9kNaOSt0t-zEx5U6o", // pragma: allowlist secret
    integration: "a18vxcxUbW9kNaOSt0t-zEx5U6o", // pragma: allowlist secret
    nonProduction: "mhclgRegisterYourRentalProperty",
  },
  isAvailableInWelsh: false,
  showInAccounts: true,
  showInServices: false,
  showInActivityHistory: true,
  showInDeleteAccount: true,
  showInSearchableList: true,
  translations: {
    en: {
      header: "Register your rental property",
      description: "Go to your landlord account.",
      linkText: "Register your rental property",
      linkUrl: "https://www.gov.uk/register-your-rental-property",
      startUrl: "https://www.gov.uk/register-your-rental-property",
      startText: "Register your rental property",
    },
  },
  isOffboarded: true, // set this as offboarded temporarily to stop alarms over the code freeze
};

export default mhclgRegisterYourRentalProperty;
