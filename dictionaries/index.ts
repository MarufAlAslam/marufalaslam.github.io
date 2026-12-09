import type { Locale } from "@/lib/i18n";
import { de } from "./de";
import { en } from "./en";
import type { Dictionary } from "./types";

export const dictionaries: Record<Locale, Dictionary> = { en, de };
export type { Dictionary };
