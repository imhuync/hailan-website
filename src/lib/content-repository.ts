import fs from "fs";
import path from "path";
import {
  DEFAULT_SITE_CONTENT,
  type SiteContentData,
  type CustomerInquiry,
} from "./content-types";

export * from "./content-types";

const DATA_FILE_PATH = path.join(process.cwd(), "data", "site-content.json");

export function getSiteContent(): SiteContentData {
  try {
    if (typeof window === "undefined" && fs.existsSync(DATA_FILE_PATH)) {
      const raw = fs.readFileSync(DATA_FILE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_SITE_CONTENT,
        ...parsed,
        settings: { ...DEFAULT_SITE_CONTENT.settings, ...(parsed.settings || {}) },
        hero: { ...DEFAULT_SITE_CONTENT.hero, ...(parsed.hero || {}) },
        awards: parsed.awards || DEFAULT_SITE_CONTENT.awards,
        combos: parsed.combos || DEFAULT_SITE_CONTENT.combos,
        inquiries: parsed.inquiries || DEFAULT_SITE_CONTENT.inquiries,
        gratitude: { ...DEFAULT_SITE_CONTENT.gratitude, ...(parsed.gratitude || {}) },
      };
    }
  } catch (error) {
    console.error("Error reading site-content.json:", error);
  }
  return DEFAULT_SITE_CONTENT;
}

export function saveSiteContent(data: Partial<SiteContentData>): SiteContentData {
  try {
    const current = getSiteContent();
    const updated: SiteContentData = {
      ...current,
      ...data,
      settings: data.settings ? { ...current.settings, ...data.settings } : current.settings,
      hero: data.hero ? { ...current.hero, ...data.hero } : current.hero,
      awards: data.awards || current.awards,
      combos: data.combos || current.combos,
      inquiries: data.inquiries || current.inquiries,
      gratitude: data.gratitude ? { ...current.gratitude, ...data.gratitude } : current.gratitude,
    };

    if (typeof window === "undefined") {
      const dir = path.dirname(DATA_FILE_PATH);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(updated, null, 2), "utf-8");
    }

    return updated;
  } catch (error) {
    console.error("Error saving site-content.json:", error);
    throw error;
  }
}

export function addCustomerInquiry(inquiry: Omit<CustomerInquiry, "id" | "createdAt" | "status">): CustomerInquiry {
  const content = getSiteContent();
  const newInquiry: CustomerInquiry = {
    ...inquiry,
    id: `inq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };
  content.inquiries.unshift(newInquiry);
  saveSiteContent({ inquiries: content.inquiries });
  return newInquiry;
}
