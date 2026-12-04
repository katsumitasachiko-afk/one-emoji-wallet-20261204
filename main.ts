import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

try {
  const bytes = readFileSync(new URL("./emoji.txt", import.meta.url));
  const source = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
  const emoji = source.slice(0, -1);

  if (
    !source.endsWith("\n") ||
    emoji.trim().length === 0 ||
    [...source].length > 280 ||
    /[\p{Cc}\p{Cf}\u2028\u2029]/u.test(emoji)
  ) {
    throw new Error(
      "emoji.txt must be one nonempty line, at most 280 characters including exactly one final LF, with no embedded controls or line separators.",
    );
  }

  const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(emoji)];

  if (
    graphemes.length !== 1 ||
    [...emoji].length !== 1 ||
    !/^\p{Extended_Pictographic}$/u.test(emoji) ||
    !/^\p{Emoji_Presentation}$/u.test(emoji)
  ) {
    throw new Error(
      "emoji.txt must contain exactly one emoji grapheme: one Extended_Pictographic code point with default emoji presentation and no extra characters.",
    );
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;

  if (outputDirectory !== undefined) {
    if (outputDirectory.length === 0 || !statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name a nonempty, existing directory.");
    }

    const artifact = join(outputDirectory, "entry.txt");
    writeFileSync(artifact, bytes, { mode: 0o644 });
    chmodSync(artifact, 0o644);
  }

  writeFileSync(process.stdout.fd, bytes);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce wallet emoji: ${detail}\n`);
  process.exitCode = 1;
}
