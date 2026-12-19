import { initializeCalculator } from "./modules/calculator.js?v=3.5";
import { initializeExports } from "./modules/exports.js?v=3.5";
import { initializeFilters } from "./modules/filters.js?v=3.5";
import { initializeLastAdded } from "./modules/last-added.js?v=3.5";
import { initializeNavigation } from "./modules/navigation.js?v=3.5";
import { initializePropertyFilters } from "./modules/property-filters.js?v=3.5";
import { initializeRowDetails } from "./modules/row-details.js?v=3.5";
import { loadTableData } from "./modules/table-data.js?v=3.5";

async function initializeApp() {
  initializeNavigation();
  initializeExports();
  initializeCalculator();
  initializeRowDetails();
  initializeFilters();
  initializeLastAdded();

  await loadTableData();
  initializePropertyFilters();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp, { once: true });
} else {
  initializeApp();
}
