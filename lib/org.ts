/** "Chulalongkorn University Language Institute (CULI)" → short "CULI", full name without the abbreviation. */
export function orgName(company: string): { short: string; full: string } {
  const m = company.match(/^(.*?)\s*\(([^)]+)\)$/);
  return m ? { short: m[2], full: m[1] } : { short: company, full: company };
}
