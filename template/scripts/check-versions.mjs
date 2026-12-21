// mise.toml sets tool versions; files that cannot read it must repeat them exactly.
import { existsSync, readFileSync } from "node:fs";

const mise = readFileSync("mise.toml", "utf8");
const want = (tool) => mise.match(new RegExp(`^${tool}\\s*=\\s*"([^"]+)"`, "m"))?.[1];
const node = want("node");
const pnpm = want("pnpm");
const problems = [];
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
if (pkg.packageManager !== `pnpm@${pnpm}`) problems.push(`package.json packageManager must be pnpm@${pnpm}`);
for (const file of ["deploy/Dockerfile.api"].filter(existsSync)) {
  for (const [, tag] of readFileSync(file, "utf8").matchAll(/^FROM node:([^\s-]+)/gm)) {
    if (tag !== node) problems.push(`${file} uses node:${tag}, mise.toml says ${node}`);
  }
}
if (problems.length > 0) {
  process.stderr.write(`${problems.join("\n")}\n`);
  process.exit(1);
}
