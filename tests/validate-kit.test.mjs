import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  parseJsonl,
  validateDatasetRecords,
  validateServiceRecords
} from "../scripts/validate-kit.mjs";

describe("parseJsonl", () => {
  it("parses non-empty JSONL records and ignores blank lines", () => {
    const records = parseJsonl('{"id":"sample","service":"GitHub","category":"dev","integration_type":"api","risk_level":"low","agent_fit":["docs"],"approval_required":["write"],"official_urls":["https://example.com"]}\n\n');
    assert.equal(records.length, 1);
    assert.equal(records[0].id, "sample");
  });
});

describe("validateServiceRecords", () => {
  it("accepts valid service records", () => {
    const errors = validateServiceRecords([
      {
        id: "github-api",
        service: "GitHub API",
        category: "developer",
        integration_type: "developer_platform",
        risk_level: "medium",
        agent_fit: ["issue_triage"],
        approval_required: ["public comments"],
        official_urls: ["https://docs.github.com/rest"]
      }
    ]);
    assert.deepEqual(errors, []);
  });

  it("reports invalid service records", () => {
    const errors = validateServiceRecords([
      {
        id: "Bad ID",
        service: "",
        category: "developer",
        integration_type: "plugin",
        risk_level: "critical",
        agent_fit: [],
        approval_required: [],
        official_urls: ["http://example.com"]
      }
    ]);
    assert.ok(errors.some((error) => error.includes("missing service")));
    assert.ok(errors.some((error) => error.includes("bad integration_type")));
    assert.ok(errors.some((error) => error.includes("bad risk_level")));
    assert.ok(errors.some((error) => error.includes("agent_fit")));
    assert.ok(errors.some((error) => error.includes("official_urls[0]")));
  });
});

describe("validateDatasetRecords", () => {
  it("accepts valid dataset records", () => {
    const errors = validateDatasetRecords([
      {
        id: "startup_support_001",
        persona: "founder",
        phase: "support",
        task: "返信案を作る",
        expected_outputs: ["送信前承認"],
        risk_level: "medium",
        approval_boundary: "担当者が確認"
      }
    ]);
    assert.deepEqual(errors, []);
  });

  it("reports duplicate dataset IDs", () => {
    const base = {
      id: "dup",
      persona: "student",
      phase: "research",
      task: "整理",
      expected_outputs: ["確認"],
      risk_level: "low",
      approval_boundary: "本人確認"
    };
    const errors = validateDatasetRecords([base, { ...base }]);
    assert.ok(errors.some((error) => error.includes("duplicate id: dup")));
  });
});
