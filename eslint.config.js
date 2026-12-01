import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["**/dist/**", "**/node_modules/**", "**/coverage/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
  {
    // Le cœur de simulation doit rester déterministe : pas de hasard ni d'horloge non maîtrisés.
    files: ["packages/core/src/**/*.ts"],
    rules: {
      "no-restricted-properties": [
        "error",
        { object: "Math", property: "random", message: "Utiliser le RNG déterministe (rng.ts)." },
        {
          object: "Date",
          property: "now",
          message: "La simulation ne dépend pas de l'horloge réelle.",
        },
        {
          object: "Math",
          property: "sin",
          message: "Fonction non déterministe entre plateformes.",
        },
        {
          object: "Math",
          property: "cos",
          message: "Fonction non déterministe entre plateformes.",
        },
        { object: "Math", property: "pow", message: "Préférer l'arithmétique entière." },
      ],
      "no-restricted-globals": ["error", "window", "document", "localStorage"],
    },
  },
  {
    // Service worker du client (JavaScript simple, exécuté par le navigateur).
    files: ["apps/client/public/**/*.js"],
    languageOptions: {
      globals: { self: "readonly", caches: "readonly", fetch: "readonly", Response: "readonly" },
    },
  },
);
