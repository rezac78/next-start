import faDashboard from "./fa/dashboard";
import faSettings from "./fa/settings";

import enDashboard from "./en/dashboard";
import enSettings from "./en/settings";

export const translations = {
  fa: {
    dashboard: faDashboard,
    settings: faSettings,
  },
  en: {
    dashboard: enDashboard,
    settings: enSettings,
  },
} as const;
