import niche from "../niche.json";
import type { Kind } from "./kinds";

export type Field = { name: string; label: string; type: "text" | "number" | "textarea"; placeholder?: string };

export type Niche = {
  slug: string;
  title: string;
  keyword: string;
  kind: Kind;
  description: string;
  monthlySearches: number;
  fields: Field[];
  sample: Record<string, string>;
  steps: string[];
  proUrl: string;
  gumroadProductId: string;
  siteUrl: string;
};

export const N = niche as Niche;
