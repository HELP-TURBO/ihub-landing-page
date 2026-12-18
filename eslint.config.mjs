import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // As imagens são servidas exatamente como foram entregues (já em WebP,
      // com versões responsivas próprias via srcset). O next/image as
      // reprocessaria, então usamos <img> de propósito.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "_source/**"]),
]);
