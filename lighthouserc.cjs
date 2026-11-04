// Runs against an app's built dist/. Pick the app with LHCI_APP (default: wip).
// Budgets follow the quality targets in docs/technology.md.
const app = process.env.LHCI_APP ?? "wip";

const budgets = {
  "categories:performance": ["error", { minScore: 0.95 }],
  "categories:accessibility": ["error", { minScore: 1 }],
  "categories:best-practices": ["error", { minScore: 1 }],
  "categories:seo": ["error", { minScore: 1 }],
  "cumulative-layout-shift": ["error", { maxNumericValue: 0.05 }],
  "largest-contentful-paint": ["error", { maxNumericValue: 2000 }],
  // Everything transferred on first load: HTML, fonts, images, scripts.
  // Total JS is checked by tests/budgets.ts, since Lighthouse doesn't count
  // the inline scripts Astro writes into the HTML.
  "total-byte-weight": ["error", { maxNumericValue: 500_000 }],
};

module.exports = {
  ci: {
    collect: {
      staticDistDir: `apps/${app}/dist`,
      numberOfRuns: 3,
    },
    assert: {
      // The 404 is noindex on purpose, which Lighthouse scores as an SEO
      // failure, so it skips only the SEO budget
      assertMatrix: [
        { matchingUrlPattern: "^(?!.*/404\\.html$)", assertions: budgets },
        {
          matchingUrlPattern: "/404\\.html$",
          assertions: { ...budgets, "categories:seo": "off" },
        },
      ],
    },
    upload: {
      target: "filesystem",
      outputDir: `.lighthouseci/${app}`,
    },
  },
};
