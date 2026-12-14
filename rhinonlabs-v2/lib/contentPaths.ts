export const directoryCategories = ["ai-platforms", "hire-developers", "technologies"] as const;
export type DirectoryCategory = (typeof directoryCategories)[number];

export function isDirectoryCategory(category: string): category is DirectoryCategory {
  return directoryCategories.some((value) => value === category);
}

export function contentPagePath(category: string, slug: string): string {
  const standaloneTeam = category === "hire-developers" && slug === "hire-software-development-team";
  return category === "ai-ml" || category === "regional" || standaloneTeam ? `/${slug}` : `/${category}/${slug}`;
}
