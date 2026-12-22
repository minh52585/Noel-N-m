# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Formspree reply form

The reply form uses Formspree so the GitHub Pages website can send messages without a backend.

1. Create a free form at <https://formspree.io/forms>.
2. Set the form's notification email to `minhpnph52585@gmail.com`.
3. Copy the endpoint shown by Formspree, such as `https://formspree.io/f/abcdwxyz`.
4. Replace `YOUR_FORM_ID` in `src/config/formspreeConfig.ts` with your endpoint.
5. Run `npm run build`, then deploy the `dist` folder or run `npm run deploy`.

The form sends the sender name, message, timestamp, website title and email subject to Formspree. No Gmail password or private API key is stored in the frontend.
