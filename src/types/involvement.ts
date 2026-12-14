export type EnquiryMode = "email" | "api";
export type EnquiryKind = "donation" | "volunteer" | "partnership" | "fundraising" | "contribution";
export type EnquiryField = { name: string; label: string; type?: "text"|"email"|"tel"|"number"|"date"|"url"|"select"|"textarea"|"checkbox"; required?: boolean; options?: string[]; maxLength?: number };
