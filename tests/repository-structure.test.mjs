import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function listMarkdownFiles(directory) {
  return fs
    .readdirSync(path.join(projectRoot, directory))
    .filter((fileName) => fileName.endsWith(".md"))
    .sort();
}

describe("repository structure", () => {
  it("contains student and startup workflow templates", () => {
    const studentTemplates = listMarkdownFiles("templates/student-ja");
    const startupTemplates = listMarkdownFiles("templates/startup-ja");

    assert.ok(studentTemplates.length >= 6, `expected at least 6 student templates, found ${studentTemplates.length}`);
    assert.ok(startupTemplates.length >= 6, `expected at least 6 startup templates, found ${startupTemplates.length}`);
  });

  it("contains examples and safety documentation", () => {
    const examples = listMarkdownFiles("examples");
    assert.ok(examples.includes("customer-discovery-synthesis-example.md"));
    assert.ok(examples.includes("student-portfolio-review-example.md"));
    assert.ok(fs.existsSync(path.join(projectRoot, "docs", "safety", "approval-boundary-matrix.md")));
  });

  it("runs tests and validation in GitHub Actions", () => {
    const workflow = fs.readFileSync(path.join(projectRoot, ".github", "workflows", "ci.yml"), "utf8");
    assert.match(workflow, /npm test/);
    assert.match(workflow, /npm run validate/);
  });
});
