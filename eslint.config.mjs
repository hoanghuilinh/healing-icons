import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Gói npm sinh lúc build
    "packages/*/dist/**",
    "packages/*/.build/**",
    "packages/*/src/**",
    // Bộ dựng 3D giữ nguyên mã gốc từ xưởng 3D (công thức hình, đã rút gọn)
    "src/lib/icon-3d/engine.js",
  ]),
]);

export default eslintConfig;
