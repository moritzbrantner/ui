#!/usr/bin/env bun

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, "..");
const packagesDir = path.join(rootDir, "packages");
const args = process.argv.slice(2);

const packageDirs =
  args.length > 0
    ? args.map((packageArg) => resolvePackageDir(packageArg))
    : readdirSync(packagesDir)
        .map((entry) => path.join(packagesDir, entry))
        .filter((entry) => existsSync(path.join(entry, "package.json")));

const errors: string[] = [];

for (const packageDir of packageDirs) {
  const packageJsonPath = path.join(packageDir, "package.json");

  if (!existsSync(packageJsonPath)) {
    errors.push(`Missing package.json in ${path.relative(rootDir, packageDir)}`);
    continue;
  }

  const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf8")) as Record<string, any>;
  const packageName = packageJson.name ?? path.relative(rootDir, packageDir) ?? packageDir;
  const stylesPath = path.join(packageDir, "styles.css");
  const componentSourcesPath = path.join(packageDir, "component-sources.css");
  const componentScanPath = path.join(packageDir, "component-scan.css");
  const files = Array.isArray(packageJson.files) ? packageJson.files : [];
  const sideEffects = Array.isArray(packageJson.sideEffects) ? packageJson.sideEffects : [];
  const stylesExport = packageJson.exports?.["./styles.css"];
  const shipsStyles =
    existsSync(stylesPath) ||
    files.includes("styles.css") ||
    stylesExport === "./styles.css" ||
    sideEffects.includes("*.css");

  if (!shipsStyles) {
    continue;
  }

  if (!existsSync(stylesPath)) {
    errors.push(`${packageName}: missing required styles.css export target`);
    continue;
  }

  const stylesheet = readFileSync(stylesPath, "utf8");
  const baseStylesPath = path.join(packageDir, "base.css");
  const baseStylesheet = existsSync(baseStylesPath) ? readFileSync(baseStylesPath, "utf8") : "";
  const effectiveStylesheet = `${stylesheet}\n${baseStylesheet}`;

  if (!/@import\s+"tailwindcss";/.test(effectiveStylesheet)) {
    errors.push(`${packageName}: styles.css or base.css must import tailwindcss`);
  }

  if (!files.includes("styles.css")) {
    errors.push(`${packageName}: package.json files must include styles.css`);
  }

  if (stylesExport !== "./styles.css") {
    errors.push(`${packageName}: package.json exports must expose ./styles.css`);
  }

  if (!files.includes("component-sources.css")) {
    errors.push(`${packageName}: package.json files must include component-sources.css`);
  }

  if (packageJson.exports?.["./component-sources.css"] !== "./component-sources.css") {
    errors.push(`${packageName}: package.json exports must expose ./component-sources.css`);
  }

  if (!existsSync(componentSourcesPath)) {
    errors.push(`${packageName}: missing required component-sources.css export target`);
  } else if (
    !existsSync(componentScanPath) ||
    !/@source\s+/.test(readFileSync(componentScanPath, "utf8"))
  ) {
    errors.push(`${packageName}: component-scan.css must declare at least one Tailwind @source`);
  }

  if (existsSync(baseStylesPath)) {
    if (!files.includes("base.css")) {
      errors.push(`${packageName}: package.json files must include base.css`);
    }

    if (packageJson.exports?.["./base.css"] !== "./base.css") {
      errors.push(`${packageName}: package.json exports must expose ./base.css`);
    }
  }

  if (!sideEffects.includes("*.css")) {
    errors.push(`${packageName}: package.json sideEffects must include *.css`);
  }
}

if (errors.length > 0) {
  console.error("Package style verification failed:");

  for (const error of errors) {
    console.error(`- ${error}`);
  }

  process.exit(1);
}

function resolvePackageDir(packageArg: string): string {
  const candidate = path.resolve(process.cwd(), packageArg);

  if (existsSync(path.join(candidate, "package.json"))) {
    return candidate;
  }

  const nestedCandidate = path.join(rootDir, packageArg);

  if (existsSync(path.join(nestedCandidate, "package.json"))) {
    return nestedCandidate;
  }

  throw new Error(`Could not resolve package directory for ${packageArg}`);
}
