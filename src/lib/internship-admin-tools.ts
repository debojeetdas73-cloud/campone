export const INTERNSHIP_CATEGORIES = [
  "government",
  "private_company",
  "iit_nit_iiit",
  "research",
  "university_educational",
  "industrial",
  "startup",
  "ngo",
  "other",
] as const;

export type InternshipCategory = (typeof INTERNSHIP_CATEGORIES)[number];

export type InternshipImportRecord = {
  title: string;
  organisation_name: string;
  description: string;
  category: string;
  application_url: string;
  source_url: string;
  application_deadline: string;
  contact_information: string;
  location: string;
  city: string;
  state: string;
  country: string;
  work_mode: string;
  duration: string;
  stipend_amount: string;
  stipend_type: string;
  eligible_streams: string;
  eligible_courses: string;
  eligible_years: string;
  required_skills: string;
  eligibility: string;
};

export type ValidatedInternshipImport = Omit<
  InternshipImportRecord,
  | "location"
  | "city"
  | "state"
  | "country"
  | "work_mode"
  | "duration"
  | "stipend_amount"
  | "stipend_type"
  | "eligible_streams"
  | "eligible_courses"
  | "eligible_years"
  | "required_skills"
  | "eligibility"
  | "contact_information"
> & {
  location: string | null;
  city: string | null;
  state: string | null;
  country: string;
  work_mode: "remote" | "hybrid" | "on_site" | null;
  duration: string | null;
  stipend_amount: number | null;
  stipend_type: "paid" | "unpaid" | "not_disclosed";
  eligible_streams: string[];
  eligible_courses: string[];
  eligible_years: string[];
  required_skills: string[];
  eligibility: string | null;
  contact_information: string | null;
  verification_status: "pending";
  status: "draft";
};

export type InvalidCsvRecord = {
  rowNumber: number;
  record: Record<string, string>;
  reasons: string[];
};

const REQUIRED_IMPORT_COLUMNS = [
  "title",
  "organisation_name",
  "description",
  "category",
  "application_url",
  "source_url",
  "application_deadline",
] as const;

export function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return (
      (url.protocol === "https:" || url.protocol === "http:") &&
      url.hostname.includes(".") &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

export function parseCsvRecords(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];

    if (quoted) {
      if (char === '"' && text[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
    } else if (char === '"' && cell.length === 0) {
      quoted = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(cell);
      if (row.some((value) => value.trim())) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  if (quoted) throw new Error("CSV contains an unclosed quoted field.");
  if (cell.length || row.length) {
    row.push(cell);
    if (row.some((value) => value.trim())) rows.push(row);
  }
  if (rows.length === 0) return [];

  const headers = rows[0].map((header) => header.trim().toLowerCase());
  if (headers.some((header) => !header)) throw new Error("CSV contains an empty column name.");
  if (new Set(headers).size !== headers.length)
    throw new Error("CSV contains duplicate column names.");

  return rows
    .slice(1)
    .map((values) =>
      Object.fromEntries(headers.map((header, index) => [header, values[index]?.trim() ?? ""])),
    );
}

function splitList(value: string): string[] {
  return value
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean);
}

function validateRecord(
  record: Record<string, string>,
  rowNumber: number,
  seenUrls: Set<string>,
): { valid: ValidatedInternshipImport | null; invalid: InvalidCsvRecord | null } {
  const reasons: string[] = [];
  for (const column of REQUIRED_IMPORT_COLUMNS) {
    if (!record[column]?.trim()) reasons.push(`${column} is required`);
  }

  const category = record.category?.trim() ?? "";
  if (category && !INTERNSHIP_CATEGORIES.includes(category as InternshipCategory)) {
    reasons.push("category is not supported");
  }
  if (record.application_url && !isValidHttpUrl(record.application_url)) {
    reasons.push("application_url must be a valid HTTP(S) URL");
  }
  if (record.source_url && !isValidHttpUrl(record.source_url)) {
    reasons.push("source_url must be a valid HTTP(S) URL");
  }
  if (record.application_deadline && !isValidIsoDate(record.application_deadline)) {
    reasons.push("application_deadline must be a valid YYYY-MM-DD date");
  }

  const canonicalUrl = record.application_url?.trim().toLowerCase() ?? "";
  if (canonicalUrl && seenUrls.has(canonicalUrl)) reasons.push("duplicate application_url");

  const stipendText = record.stipend_amount?.trim() ?? "";
  const stipend = stipendText ? Number(stipendText) : null;
  if (stipendText && (!Number.isFinite(stipend) || (stipend ?? -1) < 0)) {
    reasons.push("stipend_amount must be a non-negative number");
  }

  const workMode = record.work_mode?.trim() ?? "";
  if (workMode && !["remote", "hybrid", "on_site"].includes(workMode)) {
    reasons.push("work_mode must be remote, hybrid, or on_site");
  }

  const stipendType = record.stipend_type?.trim() || "not_disclosed";
  if (!["paid", "unpaid", "not_disclosed"].includes(stipendType)) {
    reasons.push("stipend_type must be paid, unpaid, or not_disclosed");
  }

  if (reasons.length) return { valid: null, invalid: { rowNumber, record, reasons } };
  seenUrls.add(canonicalUrl);

  return {
    invalid: null,
    valid: {
      title: record.title.trim(),
      organisation_name: record.organisation_name.trim(),
      description: record.description.trim(),
      category,
      application_url: record.application_url.trim(),
      source_url: record.source_url.trim(),
      application_deadline: record.application_deadline,
      contact_information: record.contact_information?.trim() || null,
      location: record.location?.trim() || null,
      city: record.city?.trim() || null,
      state: record.state?.trim() || null,
      country: record.country?.trim() || "India",
      work_mode: (workMode || null) as ValidatedInternshipImport["work_mode"],
      duration: record.duration?.trim() || null,
      stipend_amount: stipend,
      stipend_type: stipendType as ValidatedInternshipImport["stipend_type"],
      eligible_streams: splitList(record.eligible_streams ?? ""),
      eligible_courses: splitList(record.eligible_courses ?? ""),
      eligible_years: splitList(record.eligible_years ?? ""),
      required_skills: splitList(record.required_skills ?? ""),
      eligibility: record.eligibility?.trim() || null,
      verification_status: "pending",
      status: "draft",
    },
  };
}

export function validateInternshipCsv(
  text: string,
  existingApplicationUrls: Iterable<string>,
): { valid: ValidatedInternshipImport[]; invalid: InvalidCsvRecord[] } {
  const records = parseCsvRecords(text);
  const seenUrls = new Set(Array.from(existingApplicationUrls, (url) => url.trim().toLowerCase()));
  const valid: ValidatedInternshipImport[] = [];
  const invalid: InvalidCsvRecord[] = [];

  records.forEach((record, index) => {
    const result = validateRecord(record, index + 2, seenUrls);
    if (result.valid) valid.push(result.valid);
    if (result.invalid) invalid.push(result.invalid);
  });

  return { valid, invalid };
}

export const INTERNSHIP_CSV_TEMPLATE =
  "title,organisation_name,description,category,application_url,source_url,application_deadline,contact_information,location,city,state,country,work_mode,duration,stipend_amount,stipend_type,eligible_streams,eligible_courses,eligible_years,required_skills,eligibility";
