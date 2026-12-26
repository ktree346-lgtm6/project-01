# project-01
# jsx-lint-rules

Zero-config ESLint rules for hand-written JSX. Catches the a11y and
hydration-timing mistakes that hand-written JSX actually produces — no
framework, no build pipeline, no config file.

## Why

Most JSX linting assumes you're inside a framework with its own plugin and
build step. If you're writing JSX directly — static site generators, tiny
islands, server-rendered pages assembled by hand — you either pull in the
whole framework plugin anyway or you get nothing. This is the "nothing"
case, covered.

## Install

```bash
npm install --save-dev jsx-lint-rules
