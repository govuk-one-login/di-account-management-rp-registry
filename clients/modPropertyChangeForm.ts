import { Client } from "../interfaces/client.interface";

const modPropertyChangeForm: Client = {
  clientId: {
    production: "6q0dyEjOHARN0CthHGKZYcZlgIU", // pragma: allowlist secret
    integration: "6q0dyEjOHARN0CthHGKZYcZlgIU", // pragma: allowlist secret
    nonProduction: "modPropertyChangeForm",
  },
  isAvailableInWelsh: false,
  showInAccounts: true,
  showInServices: false,
  showInActivityHistory: true,
  showInDeleteAccount: true,
  showInSearchableList: false,
  translations: {
    en: {
      header: "Property Change Form",
      description: "Raise property change requests for MOD property.",
      linkText: "Go to your Property Change Form account",
      linkUrl: "https://pcf.dio.mcn.ace.mod.gov.uk/home",
    },
  },
  isOffboarded: false,
};

export default modPropertyChangeForm;
