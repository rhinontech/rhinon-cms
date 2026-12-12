export const solutionPath = (category: string, slug: string) =>
  category === "ai-ml" || category === "regional" || (category === "hire-developers" && slug === "hire-software-development-team")
    ? `/${slug}`
    : `/${category}/${slug}`;

export async function revalidateSite(paths: string[]) {
  const base = process.env.WEBSITE_URL;
  const secret = process.env.REVALIDATE_SECRET;
  if (!base || !secret || !paths.length) return;
  try {
    await fetch(`${base}/api/revalidate`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-revalidate-secret": secret },
      body: JSON.stringify({ paths }),
    });
  } catch (e) {
    console.error("[revalidate] failed", e);
  }
}
