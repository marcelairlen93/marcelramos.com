// Runs against an app's built dist/. Pick the app with LHCI_APP (default: wip).
// Budgets follow the quality targets in docs/technology.md.
const app = process.env.LHCI_APP ?? "wip";

module.exports = {
  ci: {
    collect: {
      staticDistDir: `apps/${app}/dist`,
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.95 }],
        "categories:accessibility": ["error", { minScore: 1 }],
        "categories:best-practices": ["error", { minScore: 1 }],
        "categories:seo": ["error", { minScore: 1 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.05 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 1800 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: `.lighthouseci/${app}`,
    },
  },
};
