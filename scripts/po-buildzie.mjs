/**
 * Next.js budowany na Windows zapisuje pliki wstępnego wczytywania jako
 * __next.oferta/__PAGE__.txt, a przeglądarka prosi o __next.oferta.__PAGE__.txt.
 * Bez tej kopii strona działa, ale każde przejście kończy się zbędnym błędem 404.
 */
import { copyFileSync, existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = "out";
let n = 0;
for (const f of existsSync(root) ? readdirSync(root, { recursive: true, withFileTypes: true }) : []) {
  if (!f.isFile() || !f.name.endsWith(".txt")) continue;
  const parts = relative(root, join(f.parentPath, f.name)).split(sep);
  const i = parts.findIndex((p) => p.startsWith("__next."));
  if (i < 0 || i === parts.length - 1) continue;
  copyFileSync(join(root, ...parts), join(root, ...parts.slice(0, i), parts.slice(i).join(".")));
  n++;
}
console.log(`po-buildzie: ${n} plików wstępnego wczytywania`);
if (/zatwierdzone:\s*false/.test(readFileSync("content/zasady.ts", "utf8"))) console.warn("UWAGA: zasady współpracy (content/zasady.ts) to propozycja. Zatwierdź je przed publikacją.");
if (/zatwierdzone:\s*false/.test(readFileSync("content/cennik.ts", "utf8"))) console.warn("UWAGA: ceny (content/cennik.ts) to średnie rynkowe, nie stawki firmy. Zatwierdź je albo ustaw pokazuj: false.");
