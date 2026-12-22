/**
 * Public Crowned K9s prices and customer-facing labels.
 * Internal strategy figures do not belong in this file.
 */
(function (global) {
  var pricing = {
    privateSession: 175,
    alumniEliteSession: 125,
    onlineFoundationsSession: 100,
    puppyInPersonSession: 150,
    transformation3Week: 500,
    transformation4Week: 650,
    transformation3WeekSavings: 25,
    transformation4WeekSavings: 50,
    bronzeMemberDaily: 80,
    bronzeStandardDaily: 95,
    goldDaily: 180,
    goldTwoWeek: 2500,
    goldThreeWeek: 3250,
    goldExtendedWeekly: 1000,
    universityAccessMonthly: 10,
    universityEliteMonthly: 160,
    labels: {
      bronze: "Crowned K9s Academy Bronze, Structure & Reinforcement",
      bronzeShort: "Academy Bronze",
      gold: "Crowned K9s Academy Gold, Behavior & Transformation",
      goldShort: "Academy Gold",
      private: "Individual Private Training",
      transformation: "Transformation Training",
      findMyPuppy: "Find My Puppy"
    }
  };

  function formatCurrency(amount) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(amount);
  }

  function hydrate(root) {
    var scope = root || document;
    scope.querySelectorAll("[data-ck-price]").forEach(function (node) {
      var key = node.getAttribute("data-ck-price");
      if (!key || typeof pricing[key] !== "number") return;
      var suffix = node.getAttribute("data-ck-price-suffix") || "";
      node.textContent = formatCurrency(pricing[key]) + suffix;
    });
    scope.querySelectorAll("[data-ck-label]").forEach(function (node) {
      var key = node.getAttribute("data-ck-label");
      if (key && pricing.labels[key]) node.textContent = pricing.labels[key];
    });
  }

  pricing.formatCurrency = formatCurrency;
  pricing.hydrate = hydrate;
  global.CrownedK9sPricing = pricing;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      hydrate(document);
    });
  } else {
    hydrate(document);
  }
})(window);
