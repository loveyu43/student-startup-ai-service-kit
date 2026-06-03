import fs from "node:fs";
import { pathToFileURL } from "node:url";

const SERVICE_REQUIRED_STRINGS = ["id", "service", "category", "integration_type", "risk_level"];
const SERVICE_REQUIRED_ARRAYS = ["agent_fit", "approval_required", "official_urls"];
const DATASET_REQUIRED_STRINGS = ["id", "persona", "phase", "task", "risk_level", "approval_boundary"];
const DATASET_REQUIRED_ARRAYS = ["expected_outputs"];
const RISK_LEVELS = new Set(["low", "medium", "high"]);
const INTEGRATION_TYPES = new Set(["api", "platform", "webhook", "developer_platform", "database", "hosting"]);

export function parseJsonl(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      try {
        return JSON.parse(line);
      } catch (error) {
        throw new Error(`Invalid JSON on non-empty line ${index + 1}: ${error.message}`);
      }
    });
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim() !== "";
}

function validateStringFields(record, label, fields, errors) {
  for (const field of fields) {
    if (!isNonEmptyString(record?.[field])) {
      errors.push(`${label}: missing ${field}`);
    }
  }
}

function validateArrayFields(record, label, fields, errors) {
  for (const field of fields) {
    if (!Array.isArray(record?.[field]) || record[field].length === 0) {
      errors.push(`${label}: ${field} must be a non-empty array`);
      continue;
    }

    record[field].forEach((item, index) => {
      if (!isNonEmptyString(item)) {
        errors.push(`${label}: ${field}[${index}] must be a non-empty string`);
      }
    });
  }
}

function validateUniqueIds(records, errors) {
  const ids = new Set();

  records.forEach((record, index) => {
    const label = isNonEmptyString(record?.id) ? record.id : `record ${index + 1}`;
    if (!isNonEmptyString(record?.id)) return;
    if (ids.has(record.id)) {
      errors.push(`duplicate id: ${record.id}`);
    }
    ids.add(record.id);
    if (!/^[a-z0-9][a-z0-9_-]+$/.test(record.id)) {
      errors.push(`${label}: id must be lowercase kebab/snake style`);
    }
  });
}

export function validateServiceRecords(records) {
  const errors = [];
  validateUniqueIds(records, errors);

  records.forEach((record, index) => {
    const label = isNonEmptyString(record?.id) ? record.id : `record ${index + 1}`;
    validateStringFields(record, label, SERVICE_REQUIRED_STRINGS, errors);
    validateArrayFields(record, label, SERVICE_REQUIRED_ARRAYS, errors);

    if (isNonEmptyString(record?.integration_type) && !INTEGRATION_TYPES.has(record.integration_type)) {
      errors.push(`${label}: bad integration_type ${record.integration_type}`);
    }

    if (isNonEmptyString(record?.risk_level) && !RISK_LEVELS.has(record.risk_level)) {
      errors.push(`${label}: bad risk_level ${record.risk_level}`);
    }

    if (Array.isArray(record?.official_urls)) {
      record.official_urls.forEach((url, urlIndex) => {
        if (isNonEmptyString(url) && !/^https:\/\//.test(url)) {
          errors.push(`${label}: official_urls[${urlIndex}] must be an https URL`);
        }
      });
    }
  });

  return errors;
}

export function validateDatasetRecords(records) {
  const errors = [];
  validateUniqueIds(records, errors);

  records.forEach((record, index) => {
    const label = isNonEmptyString(record?.id) ? record.id : `record ${index + 1}`;
    validateStringFields(record, label, DATASET_REQUIRED_STRINGS, errors);
    validateArrayFields(record, label, DATASET_REQUIRED_ARRAYS, errors);

    if (isNonEmptyString(record?.risk_level) && !RISK_LEVELS.has(record.risk_level)) {
      errors.push(`${label}: bad risk_level ${record.risk_level}`);
    }
  });

  return errors;
}

function throwIfErrors(errors, filePath) {
  if (errors.length === 0) return;
  const message = [`Validation failed for ${filePath}:`, ...errors.map((error) => `- ${error}`)].join("\n");
  throw new Error(message);
}

export function validateServiceFile(filePath) {
  const records = parseJsonl(fs.readFileSync(filePath, "utf8"));
  const errors = validateServiceRecords(records);
  throwIfErrors(errors, filePath);
  return records;
}

export function validateDatasetFile(filePath) {
  const records = parseJsonl(fs.readFileSync(filePath, "utf8"));
  const errors = validateDatasetRecords(records);
  throwIfErrors(errors, filePath);
  return records;
}

function runCli(argv) {
  const kind = argv[2];
  const filePath = argv[3];

  if (kind === "services" && filePath) {
    const records = validateServiceFile(filePath);
    console.log(`Validated ${records.length} service records.`);
    return 0;
  }

  if (kind === "dataset" && filePath) {
    const records = validateDatasetFile(filePath);
    console.log(`Validated ${records.length} dataset records.`);
    return 0;
  }

  console.error("Usage: node scripts/validate-kit.mjs <services|dataset> <file>");
  return 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = runCli(process.argv);
}
