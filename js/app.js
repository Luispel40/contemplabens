import { initializeCalculator } from "./modules/calculator.js";
import { initializeExports } from "./modules/exports.js";
import { initializeFilters } from "./modules/filters.js";
import { initializeLastAdded } from "./modules/last-added.js";
import { initializeNavigation } from "./modules/navigation.js";
import { initializePropertyFilters } from "./modules/property-filters.js";
import { initializeRowDetails } from "./modules/row-details.js";
import { loadTableData } from "./modules/table-data.js";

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
