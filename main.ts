// One Image: Santa's Reindeer Caught Napping on the Job
// Wordless comedy entry: one chubby reindeer is fast asleep on its back
// in the snow on Christmas Eve, harness only half on, while Santa waits
// beside the loaded sleigh with crossed arms and a tapping boot.
// This program copies the finished artwork (entry.png, 1024x1024)
// byte-for-byte into the output directory.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));

// Locate the artwork next to this file first, then in the working directory.
const candidates: string[] = [join(here, "entry.png"), resolve("entry.png")];
const source: string | undefined = candidates.find((p: string) => existsSync(p));
if (!source) {
  throw new Error("entry.png not found next to main.ts or in the working directory");
}

// Respect MAKEFUN_OUTPUT_DIR whether it is absolute or relative;
// fall back to /output when it is unset or empty.
const requested: string = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
const outputDir: string =
  requested.length > 0
    ? isAbsolute(requested)
      ? requested
      : resolve(requested)
    : "/output";

// Validate the artwork before copying: real PNG signature, exactly
// 1024x1024 from the IHDR chunk, and within the 1 MiB size limit.
const bytes: Buffer = readFileSync(source);
if (bytes.length < 24) {
  throw new Error(
    "entry.png is too short to contain a PNG IHDR header: " + bytes.length + " bytes",
  );
}
const pngSignature: number[] = [137, 80, 78, 71, 13, 10, 26, 10];
const signatureOk: boolean = pngSignature.every(
  (value: number, index: number) => bytes[index] === value,
);
if (!signatureOk) {
  throw new Error("entry.png is not a PNG file");
}
const width: number = bytes.readUInt32BE(16);
const height: number = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error("entry.png must be 1024x1024, got " + width + "x" + height);
}
if (bytes.length > 1024 * 1024) {
  throw new Error("entry.png exceeds 1 MiB: " + bytes.length + " bytes");
}

if (existsSync(outputDir) && !statSync(outputDir).isDirectory()) {
  throw new Error("output directory path exists but is not a directory: " + outputDir);
}
mkdirSync(outputDir, { recursive: true });
const destination: string = join(outputDir, "entry.png");
copyFileSync(source, destination);
if (statSync(destination).size !== bytes.length) {
  throw new Error("copied entry.png size does not match the source");
}
console.log(
  "Wrote " + destination + " (" + width + "x" + height + ", " + bytes.length + " bytes)",
);
