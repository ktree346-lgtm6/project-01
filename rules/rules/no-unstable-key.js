/**
 * Flags array-map JSX where the key is derived from the array index,
 * i.e. `items.map((item, i) => <li key={i} />)`.
 *
 * Index keys are the most common cause of state getting attached to the
 * wrong row after a reorder or insert — which shows up as hydration
 * mismatches in static/SSR-rendered sites.
 */
module.exports = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Disallow array-index values in JSX key props",
      category: "Possible Errors",
      recommended: true,
      url: "https://github.com/YOURNAME/jsx-lint-rules#no-unstable-key",
    },
    schema: [],
    messages: {
      indexKey:
        'JSX key uses the array index ("{{name}}"). Use a stable id instead.',
    },
  },

  create(context) {
    return {
      JSXAttribute(node) {
        if (node.name.name !== "key") return;

        const value = node.value;
        if (
          value &&
          value.type === "JSXExpressionContainer" &&
          value.expression.type === "Identifier"
        ) {
          const name = value.expression.name;
          // common index names
          if (["i", "idx", "index", "j", "k"].includes(name)) {
            context.report({
              node,
              messageId: "indexKey",
              data: { name },
            });
          }
        }
      },
    };
  },
};
