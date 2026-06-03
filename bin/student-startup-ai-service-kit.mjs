#!/usr/bin/env node
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  validateDatasetFile,
  validateServiceFile
} from "../scripts/validate-kit.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function usage() {
  console.error("Usage: student-startup-ai-service-kit <validate|validate:services|validate:dataset> [path]");
}

function run(argv) {
  const command = argv[2] ?? "validate";
  const targetPath = argv[3];

  if (command === "validate") {
    const servicesPath = path.join(projectRoot, "data", "service-integration-candidates.jsonl");
    const datasetPath = path.join(projectRoot, "datasets", "agent-task-evaluation-samples.jsonl");
    validateServiceFile(servicesPath);
    validateDatasetFile(datasetPath);
    console.log("Validated service catalog and evaluation dataset.");
    return 0;
  }

  if (command === "validate:services") {
    validateServiceFile(targetPath ?? path.join(projectRoot, "data", "service-integration-candidates.jsonl"));
    console.log("Validated service catalog.");
    return 0;
  }

  if (command === "validate:dataset") {
    validateDatasetFile(targetPath ?? path.join(projectRoot, "datasets", "agent-task-evaluation-samples.jsonl"));
    console.log("Validated evaluation dataset.");
    return 0;
  }

  usage();
  return 1;
}

process.exitCode = run(process.argv);
