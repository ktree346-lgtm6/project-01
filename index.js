/**
 * jsx-lint-rules
 * Zero-config ESLint rules for hand-written JSX.
 *
 * Two rules, both aimed at the cases the big framework plugins miss:
 *   - jsx-a11y/no-img-missing-alt   (accessibility)
 *   - jsx/no-unstable-key           (hydration / reconciliation timing)
 */

module.exports = {
  rules: {
    "no-img-missing-alt": require("./rules/no-img-missing-alt"),
    "no-unstable-key": require("./rules/no-unstable-key"),
  },
};
