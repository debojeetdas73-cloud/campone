import { describe, expect, test } from "bun:test";
import {
  isValidHttpUrl,
  isValidIsoDate,
  parseCsvRecords,
  validateInternshipCsv,
} from "../src/lib/internship-admin-tools";

const HEADER =
  "title,organisation_name,description,category,application_url,source_url,application_deadline";

describe("internship admin imports", () => {
  test("parses quoted commas, escaped quotes, and CRLF rows", () => {
    const records = parseCsvRecords(
      `${HEADER}\r\n"Research, summer intern","Institute ""A""",Description,research,https://example.org/apply,https://example.org/source,2027-06-30`,
    );

    expect(records[0].title).toBe("Research, summer intern");
    expect(records[0].organisation_name).toBe('Institute "A"');
  });

  test("rejects malformed or non-HTTP application URLs and invalid dates", () => {
    expect(isValidHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isValidHttpUrl("https://example.org/apply")).toBe(true);
    expect(isValidIsoDate("2027-02-29")).toBe(false);
    expect(isValidIsoDate("2028-02-29")).toBe(true);

    const { valid, invalid } = validateInternshipCsv(
      `${HEADER}\nIntern,Org,Description,research,javascript:alert(1),https://example.org/source,2027-02-29`,
      [],
    );

    expect(valid).toHaveLength(0);
    expect(invalid[0].reasons).toContain("application_url must be a valid HTTP(S) URL");
    expect(invalid[0].reasons).toContain("application_deadline must be a valid YYYY-MM-DD date");
  });

  test("detects existing and within-file duplicates and never auto-publishes imports", () => {
    const row =
      "Intern,Org,Description,research,https://example.org/apply,https://example.org/source,2027-06-30";
    const { valid, invalid } = validateInternshipCsv(
      `${HEADER}\n${row}\n${row.replace("Intern,Org", "Another,Other")}`,
      ["https://example.org/apply"],
    );

    expect(valid).toHaveLength(0);
    expect(invalid).toHaveLength(2);
    expect(invalid[0].reasons).toContain("duplicate application_url");

    const fresh = validateInternshipCsv(`${HEADER}\n${row}`, []);
    expect(fresh.valid[0].status).toBe("draft");
    expect(fresh.valid[0].verification_status).toBe("pending");
  });

  test("reports required columns missing from an otherwise valid CSV header", () => {
    const { valid, invalid } = validateInternshipCsv("title,organisation_name\nIntern,Org", []);
    expect(valid).toHaveLength(0);
    expect(invalid[0].reasons).toContain("description is required");
    expect(invalid[0].reasons).toContain("application_deadline is required");
  });
});
