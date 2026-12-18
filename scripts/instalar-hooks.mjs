/**
 * Roda no "npm install" (script prepare): ativa os hooks de .githooks neste clone.
 * Fora de um repositório git (ex.: build na Vercel) não faz nada.
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

if (existsSync(".git")) {
  try {
    execFileSync("git", ["config", "core.hooksPath", ".githooks"], { stdio: "ignore" });
  } catch {}
}
