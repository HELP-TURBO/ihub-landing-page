/**
 * Cria uma branch no padrão do time: ihub-<nome-da-alteracao>, a partir da main.
 *   npm run branch -- ajuste no rodapé   →   ihub-ajuste-no-rodape
 */
import { execFileSync } from "node:child_process";

const nome = process.argv.slice(2).join(" ");
const slug = nome
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "")
  .slice(0, 60)
  .replace(/-+$/, "");

if (!slug) {
  console.error('Informe o nome da alteração. Ex.: npm run branch -- ajuste no rodape');
  process.exit(1);
}

const branch = `ihub-${slug}`;
try {
  execFileSync("git", ["switch", "-c", branch, "main"], { stdio: "inherit" });
  console.log(`\nBranch ${branch} criada a partir da main.`);
} catch {
  process.exit(1);
}
