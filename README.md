# XHS Real Keywords

Evidence-backed keyword research for Xiaohongshu / Rednote.

Input an industry, niche, or seed keyword such as `新加坡留学`, then collect real Xiaohongshu search evidence and export a keyword map with traceable sources.

This tool is designed for creators, marketers, study-abroad consultants, and content operators who want keyword ideas from the platform itself instead of guessed topics.

## What It Collects

The collector first tries Xiaohongshu search suggestions. If the current PC page does not expose a normal search input, it falls back to the search result page and extracts:

- `大家都在搜` related searches
- search filter / refinement terms
- top result note titles
- note URLs used as evidence

It does **not** claim to provide official search volume. It gives platform-observed keyword evidence.

## Features

- Input any industry or seed keyword
- Export `JSON`, `CSV`, and `Markdown`
- Keep source evidence for every keyword
- Classify keyword intent, such as cost, application, school choice, risk, lifestyle, and employment
- Reuse a browser profile when login or verification is required
- Avoid publishing, liking, commenting, following, or modifying account state
- Includes a Codex skill for repeated agent workflows

## Install

```bash
git clone https://github.com/lsuyu899-tech/xhs-real-keywords.git
cd xhs-real-keywords
npm install
npm run install:browsers
```

On Windows PowerShell, use `.cmd` variants if your shell blocks npm shims:

```powershell
npm.cmd install
npm.cmd run install:browsers
```

## Quick Start

```bash
npm run collect -- --industry 新加坡留学 --depth 1 --max-seeds 1 --channel chrome --profile-dir .cache/xhs-profile
```

Windows:

```powershell
npm.cmd run collect -- --industry 新加坡留学 --depth 1 --max-seeds 1 --channel chrome --profile-dir .cache/xhs-profile
```

If Xiaohongshu asks for login or verification, run headed and give yourself time to complete it:

```powershell
npm.cmd run collect -- --industry 新加坡留学 --depth 1 --max-seeds 1 --channel chrome --profile-dir .cache/xhs-profile --startup-wait-ms 60000
```

The browser profile directory is used by Chrome/Playwright. The script does not print or inspect cookies.

## Options

| Option | Default | Description |
|---|---:|---|
| `--industry <keyword>` | required | Seed industry/topic keyword |
| `--input <file>` | none | Read seed keywords from a text file, one per line |
| `--depth <n>` | `1` | Expansion depth. Start with `1`; use `2` after the first run succeeds |
| `--max-seeds <n>` | `25` | Maximum seed keywords to process |
| `--out-dir <dir>` | `output` | Output directory |
| `--headless` | false | Run browser without UI |
| `--channel chrome` | none | Use local Chrome, recommended on Windows |
| `--executable-path <path>` | none | Use a specific browser executable |
| `--profile-dir <dir>` | none | Reuse an isolated browser profile |
| `--slow-mo <ms>` | `80` | Delay browser actions |
| `--timeout-ms <ms>` | `18000` | Per-keyword wait timeout |
| `--startup-wait-ms <ms>` | `0` | Wait after opening the page so you can log in or verify |

## Output

Each run creates files under `output/`:

- `xhs-keywords-*.json`: complete structured data and evidence
- `xhs-keywords-*.csv`: spreadsheet-friendly table
- `xhs-keywords-*.md`: readable keyword map

Important fields:

| Field | Meaning |
|---|---|
| `keyword` | Collected or derived keyword |
| `intent` | Lightweight intent category |
| `score` | Heuristic score based on source count, rank, and depth |
| `sourceType` | `xiaohongshu_search_suggestion`, `xiaohongshu_search_result_page`, or `xiaohongshu_note_title` |
| `firstSourceSeed` | Seed keyword that first produced the result |
| `evidenceUrl` | Search page or note URL supporting the keyword |
| `evidenceSummary` | Human-readable source explanation |

## Example Result

For `新加坡留学`, the collector found keywords such as:

- `新加坡留学一年多少钱`
- `新加坡留学中介`
- `新加坡生活`
- `新加坡留学申请`
- `张雪峰谈新加坡留学`
- `新加坡留学劝退`
- `初中毕业新加坡留学`

These came from the live Xiaohongshu search result page, including related-search terms and top note titles.

## Codex Skill

This repository includes a reusable Codex skill at:

```text
skills/xhs-real-keywords/
```

To install it locally:

```powershell
Copy-Item -Recurse -Force .\skills\xhs-real-keywords "$env:USERPROFILE\.codex\skills\xhs-real-keywords"
```

Then ask Codex:

```text
Use $xhs-real-keywords to collect real Xiaohongshu keywords for 新加坡留学.
```

## GitHub Search Keywords

Suggested GitHub topics:

```text
xiaohongshu, xhs, rednote, keyword-research, seo, search-suggestions, content-research, playwright, codex-skill, social-media-marketing
```

Chinese discovery keywords:

```text
小红书关键词, 小红书搜索词, 小红书下拉词, 小红书大家都在搜, 小红书选题, 小红书SEO, 小红书内容运营
```

## Safety And Boundaries

This project only reads visible/search-result data. It does not publish posts, comment, like, follow, message users, or operate creator accounts.

If Xiaohongshu returns an IP-risk page, login wall, empty page, or missing search results, the tool should report the blocker. Do not treat blocked runs as valid keyword research.

## License

MIT
