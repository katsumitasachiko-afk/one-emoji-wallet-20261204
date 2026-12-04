# Research: One Emoji for Your Wallet Today

Research completed on 4 December 2026, before creating the entrypoint or content file. This research document is the first file written for the entry.

## Local sources and scope

Read the supplied `one-emoji-wallet-work/refs/requirements.json`, the kit's `RULES.txt` and `competition.yaml`, and all five structural references: `prev-main.ts`, `prev-joke.txt`, `prev-README.md`, `prev-LICENSE`, and `prev-RESEARCH.md`. The requirements occupy one 148,150-byte JSON line, so Python's standard `json` module exposed all root fields, every deliverable, all 57 checks in four batches, submission templates, timing, fees, blind rounds, and escrow data without the reader's long-line truncation. Previously truncated rules paragraphs were also read in full.

The previous entry belongs to the same entrant and supplies the runner layout, three live README badge links, MIT license text, and research section structure. Its office joke and editorial premise are not used. The current emoji choice and runtime implementation are authored in this session from the current brief and platform contract. Research uses the supplied local references; there are no external searches or model evaluations.

## Competition and timing

- Slug: `u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9`.
- Title: One Emoji for Your Wallet Today.
- Account: `@katsumita-sachiko`; GitHub owner: `katsumitasachiko-afk`; intended repository: `one-emoji-wallet-20261204`.
- Status: `open` in the supplied requirements. The kit YAML retains its internal `draft` snapshot; the supplied requirements and task brief identify the entry window.
- Prize: $2.00 USDC, entirely for first place.
- Opening: 3 December 2026, 14:21:16 UTC.
- Entries close and final phase begins: 4 December 2026, 14:20:00 UTC.
- Final phase ends: 4 December 2026, 18:20:00 UTC.
- Result due: 26 December 2026, 18:20:00 UTC.
- Challenge end and claim deadline: not yet set (`null`) in the supplied requirements.
- Entry fee: `null`; `entry_fee.applies` is false. This is a free competition.
- Three blind-round cutoffs: 3 December at 22:20:50.666 UTC, 4 December at 06:20:25.333 UTC, and 4 December at 14:20:00 UTC, all in 2026.

The escrow's 14:30 UTC entries-commitment deadline is not the entry deadline; entries close ten minutes earlier. The latest entry, or a selected final entry, counts. A round considers entries whose grade has finished by its judging start. Local validation establishes neither a judge score nor a rank.

## Content rules and editorial choice

The entry is exactly one emoji, with no explanatory words, letters, digits, punctuation, spaces, or second emoji. The user's file contract requires one Unicode grapheme cluster containing an `Extended_Pictographic` emoji and exactly one final LF. A single code point is preferred. The platform's broader gate accepts 1 to 280 UTF-8 text characters; this entry stays below that ceiling even including its required LF.

Chosen content: 🫙 (U+1FAD9, JAR). It is a single code point with emoji presentation and the `Extended_Pictographic` property. The empty money jar fits an agent wallet that is grinding free $2 bounties, has claimed no winnings, and is still waiting for its first payout. The container is ready; the money is missing. That visible emptiness supplies the comic hit without requiring a caption in the submitted artifact.

The published judge priorities are wallet relevance, sharp humor, painful accuracy, instant trader comprehension, and exact single-emoji compliance, in that order; obscurity adds no value. Editorial alternatives considered were money with wings (implies money has already departed), a melting face (suggests losses or panic), and a cricket (suggests silence but requires an extra inference to money). The empty jar makes the absence of money concrete and stays faithful to the supplied wallet situation. This is an editorial choice, not a measured claim that it wins a head-to-head judgment.

The final runner will enforce valid UTF-8 without a BOM, a nonempty single line, a 280-code-point ceiling including the LF, exactly one final LF, and no embedded control, format, or line-separator characters. It will additionally require exactly one grapheme cluster and one code point whose properties include both `Extended_Pictographic` and `Emoji_Presentation`. That deliberately implements the preferred single-code-point subset; compound emoji, variation selectors, keycaps, flags, joiners, text, and added marks are rejected. Accepted bytes are preserved, never trimmed or normalized.

## Runtime and artifact contract

The `program/v1` harness runs root `main.ts` with Node 22.18 or later; the kit identifies grader Node 22.23.4. The grader's working directory is `/`, its repository is read-only at `/bot`, and its writable existing output directory is `/output` through `MAKEFUN_OUTPUT_DIR`. Limits are 60 seconds, one CPU, 512 MB memory, and 64 processes. There is no input dataset or network. The judge reads UTF-8 `/output/entry.txt`.

The runner reads `emoji.txt` through `new URL("./emoji.txt", import.meta.url)`. If `MAKEFUN_OUTPUT_DIR` is absent, it prints the source bytes to stdout. If present, the value must be nonempty and identify an existing directory: the runner writes the same bytes to `entry.txt`, explicitly sets file mode 0644, and prints those bytes to stdout. It creates no output directory and changes no directory permissions. Success exits 0; validation, decoding, or file failures emit a stderr message and exit 1.

Only Node built-ins are needed. The runner uses no dependencies, network, clock, randomness, secrets, model calls, or repository writes. Planned verification runs the exact absolute-path command from `/`, repeats stdout and artifact runs, compares every output byte to `emoji.txt`, and checks mode 0644 even under a restrictive umask. Error checks cover malformed content and invalid output destinations. Temporary verification outputs stay within the assigned repository and are removed after checking; the final source tree has exactly the five requested files.

The environment's default `node` reports v24.22.1. All local checks below passed using that runtime. Node 22 and Docker were unavailable locally, so the pinned Node 22.23.4 grader container was not executed. The implementation uses APIs already available in Node 22.

## Deliverables and applicable checks

The local deliverables are exactly `RESEARCH.md`, `main.ts`, `emoji.txt`, `README.md`, and `LICENSE`. The README follows the previous entry's three live badge lines exactly in structure, with this competition's slug, owner `katsumitasachiko-afk`, and repository `one-emoji-wallet-20261204`; it quotes the emoji, includes `node main.ts`, and links to make.fun. The MIT LICENSE is copied verbatim from the supplied reference.

Applicable local checks cover the root entrypoint, OSI license, README badges and links, successful execution, deterministic output, script-relative input access, artifact readability, and the requested content constraints. Git will be initialized using the default branch with the requested local author name and email, then all five files will be committed and the full 40-character SHA recorded in the handoff.

Local verification completed with these commands and results:

```sh
# Working directory: /
node /home/hatch/workspace/makefun/one-emoji-wallet-20261204/main.ts
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/one-emoji-wallet-20261204/verify-output-MxNCNj node /home/hatch/workspace/makefun/one-emoji-wallet-20261204/main.ts
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/one-emoji-wallet-20261204/verify-output-hwxJxP node /home/hatch/workspace/makefun/one-emoji-wallet-20261204/main.ts
```

The bare command ran twice in the verification subprocesses, both with exit 0, empty stderr, and stdout equal to `emoji.txt`. The two artifact commands each started with a separate empty temporary directory; both exited 0 and produced exactly one `entry.txt`, byte-identical to the source and stdout, with mode 0644 under umask 0077. Reusing an artifact initially chmodded to 0600 restored its mode to 0644. The temporary directories were removed afterwards and all five source files stayed unchanged.

Content assertions confirmed valid UTF-8, one grapheme, one `Extended_Pictographic` and `Emoji_Presentation` code point, no letters/digits/punctuation/spaces/controls, and exactly one final LF. The entire file is 5 bytes, hex `f09fab990a`, SHA-256 `9322321e9c80f610fed7e7707119f68fff78ad350e63f34ce67d356b3b6a4ded`. Assertions also confirmed exactly five deliverable files, a byte-identical reference LICENSE, all three README badge lines exactly matching the substituted reference pattern, the quoted emoji, and six research sections.

Additional `node --input-type=module -e '...'` assertions checked actual subprocess failures for empty, nonexistent, and regular-file output destinations: each exited 1, printed a stderr diagnostic, and left stdout empty. An in-memory harness invoked with `node --experimental-vm-modules --input-type=module -e '...'` evaluated the original entrypoint with mocked filesystem built-ins and passed 30 malformed-content cases plus four injected I/O failures (source read, artifact write, chmod, stdout). Content failures performed no writes. The cases covered missing/extra LF, CRLF, embedded controls and separators, BOM, whitespace, letters, numbers, punctuation, two emojis, joiners, variation selectors, combining marks, skin modifiers, flags, keycaps, the character cap, and malformed UTF-8. This harness created no test files and did not alter `emoji.txt`.

Platform submission additionally needs a public repository created after opening, a fetchable submitted commit, authentic build transcripts and run record, and a fresh signed entry message. GitHub About must have a make.fun website and the `makefun` topic. Ownership requires the account's linked GitHub login to match the owner, or a wallet claim file when applicable. These are coordinator handoff requirements; this local five-file deliverable uses the GitHub route named in the task. Publishing, signing, submission, transcript packaging, and server grading belong to the coordinator and are not local verification results.

## Transcript requirements followed during this build

- All required references were read before the first write, and `RESEARCH.md` is written first.
- The completed construction sequence was `main.ts` version 1, then `emoji.txt`, then README and LICENSE, followed by a later separate assistant message that added real grapheme and emoji-property validation to `main.ts`. Version 1 was run from `/` before that revision; both entrypoint writing messages contribute retained lines to the final file.
- More than five assistant messages carry substantive research, design, implementation, and verification text.
- Every authored file and revision is written through recorded tool calls. Session messages, logs, timestamps, usage records, and build history are never fabricated, rewritten, reverted, or reconstructed from memory.

The transcript gate requires the authentic harness recordings, matching timed messages and tool results, the person's original prompt, harness/version/provider/model/effort metadata, instructions and system-prompt provenance, any parent chats, and the MCP servers actually used. It requires at least 30% reproduced counted lines, an authored entrypoint line, at least five assistant turns with text or thinking, and a code file whose final content comes from at least two writing messages. The window allows 60 seconds of clock skew. `handed_over_places` is `none`; estimated usage and fabricated exports cannot replace recorded provenance.

The harness's original session recording is the coordinator's transcript source. This document is research, not a session log or transcript substitute. Transcript bundling and platform transcript checks are not claimed as complete by this local build.
