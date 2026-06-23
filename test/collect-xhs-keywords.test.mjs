import assert from "node:assert/strict";
import test from "node:test";

import {
  buildCsv,
  buildFinalRecords,
  extractSuggestions,
  inferIntent,
  parseArgs,
  shouldCaptureRecommendResponse,
} from "../src/collect-xhs-keywords.mjs";

test("parseArgs reads main CLI options", () => {
  const options = parseArgs([
    "--industry",
    "新加坡留学",
    "--depth",
    "2",
    "--max-seeds",
    "30",
    "--channel",
    "chrome",
    "--profile-dir",
    ".cache/xhs-profile",
    "--startup-wait-ms",
    "60000",
    "--headless",
  ]);

  assert.equal(options.industry, "新加坡留学");
  assert.equal(options.depth, 2);
  assert.equal(options.maxSeeds, 30);
  assert.equal(options.channel, "chrome");
  assert.equal(options.profileDir, ".cache/xhs-profile");
  assert.equal(options.startupWaitMs, 60000);
  assert.equal(options.headless, true);
});

test("shouldCaptureRecommendResponse matches the exact Xiaohongshu suggestion request", () => {
  const url =
    "https://www.xiaohongshu.com/api/sns/web/v1/search/recommend?keyword=%E6%96%B0%E5%8A%A0%E5%9D%A1%E7%95%99%E5%AD%A6";

  assert.equal(shouldCaptureRecommendResponse(url, "新加坡留学"), true);
  assert.equal(shouldCaptureRecommendResponse(url, "英国留学"), false);
});

test("extractSuggestions pulls text from Xiaohongshu response shape", () => {
  const payload = {
    data: {
      sug_items: [
        { text: " 新加坡留学费用 " },
        { text: "新加坡硕士申请" },
        { text: "" },
      ],
    },
  };

  assert.deepEqual(extractSuggestions(payload), ["新加坡留学费用", "新加坡硕士申请"]);
});

test("inferIntent classifies common study-abroad keywords", () => {
  assert.equal(inferIntent("新加坡留学费用"), "费用预算");
  assert.equal(inferIntent("新加坡硕士申请条件"), "申请条件");
  assert.equal(inferIntent("新加坡留学就业"), "就业身份");
});

test("buildFinalRecords scores and keeps source evidence", () => {
  const records = new Map([
    [
      "新加坡留学费用",
      {
        keyword: "新加坡留学费用",
        intent: "费用预算",
        firstSourceSeed: "新加坡留学",
        firstDepth: 1,
        bestRank: 1,
        sourceType: "xiaohongshu_search_suggestion",
        platform: "xiaohongshu",
        evidenceUrl: "https://www.xiaohongshu.com/search_result?keyword=%E6%96%B0%E5%8A%A0%E5%9D%A1%E7%95%99%E5%AD%A6",
        capturedAt: "2026-06-23T00:00:00.000Z",
        sources: [{ sourceSeed: "新加坡留学", rank: 1, depth: 1 }],
      },
    ],
  ]);

  const result = buildFinalRecords(records);
  assert.equal(result.length, 1);
  assert.equal(result[0].keyword, "新加坡留学费用");
  assert.match(result[0].evidenceSummary, /小红书搜索框联想词/u);
  assert.ok(result[0].score > 0);
});

test("buildCsv includes source fields", () => {
  const csv = buildCsv([
    {
      keyword: "新加坡留学费用",
      intent: "费用预算",
      score: 31,
      sourceType: "xiaohongshu_search_suggestion",
      firstSourceSeed: "新加坡留学",
      sources: [{ sourceSeed: "新加坡留学" }],
      bestRank: 1,
      firstDepth: 1,
      evidenceUrl: "https://www.xiaohongshu.com/search_result?keyword=x",
      capturedAt: "2026-06-23T00:00:00.000Z",
      evidenceSummary: "来自小红书搜索框联想词",
    },
  ]);

  assert.match(csv, /keyword,intent,score/u);
  assert.match(csv, /xiaohongshu_search_suggestion/u);
});
