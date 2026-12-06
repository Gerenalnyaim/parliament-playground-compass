import type { Template, TemplateCategory } from "./build";
import { FICTIONAL } from "./fictional";
import { HISTORICAL } from "./historical";
import { MODERN } from "./modern";
import { FICTIONAL_EXTRA } from "./fictional-extra";
import { MORE_TEMPLATES } from "./more";

export type { Template, TemplateCategory };

export const TEMPLATE_CATEGORIES: { id: TemplateCategory; label: string }[] = [
  { id: "modern", label: "Modern day" },
  { id: "historical", label: "Historical" },
  { id: "fictional", label: "Fictional & what if" },
];

export const TEMPLATES: Template[] = [...MODERN, ...HISTORICAL, ...FICTIONAL, ...FICTIONAL_EXTRA, ...MORE_TEMPLATES];
