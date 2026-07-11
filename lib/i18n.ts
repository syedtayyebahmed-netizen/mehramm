import en from "@/messages/en.json";

const dictionary: Record<string, string> = en;

export function t(key: string): string {
  return dictionary[key] ?? key;
}
