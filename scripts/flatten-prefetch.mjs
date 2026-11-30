// Works around a Next.js 16 static-export mismatch: the build writes route
// prefetch data as nested folders (about/__next.about/__PAGE__.txt), but the
// browser requests flat files (about/__next.about.__PAGE__.txt). Without this,
// static hosts answer those prefetches with 404 and in-site navigation is slower.
// Runs automatically after `next build` (the "postbuild" script).
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let copied = 0;

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? filesUnder(path) : [path];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory() || name === "_next") continue;
    if (name.startsWith("__next.")) {
      for (const file of filesUnder(path)) {
        const flat = join(dir, `${name}.${relative(path, file).split(sep).join(".")}`);
        if (!existsSync(flat)) {
          copyFileSync(file, flat);
          copied++;
        }
      }
    } else {
      walk(path);
    }
  }
}

if (!existsSync(OUT)) {
  console.error(`flatten-prefetch: ${OUT}/ not found; run next build first.`);
  process.exit(1);
}
walk(OUT);
console.log(`flatten-prefetch: added ${copied} prefetch file(s) to ${OUT}/`);
