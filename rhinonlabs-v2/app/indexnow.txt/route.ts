// IndexNow ownership proof. When a post is published, the backend pings api.indexnow.org with
// keyLocation=<site>/indexnow.txt; Bing and the other IndexNow engines fetch this file and check
// that it matches the key they were sent (rhinontech/backend/src/services/indexNow.ts).
// The key is public by design; INDEXNOW_KEY overrides it and must then match the backend's value.
const DEFAULT_KEY = "a5475ae866cf66166a98a29eeed3c8f3";

export const dynamic = "force-static";

export function GET() {
  return new Response(process.env.INDEXNOW_KEY || DEFAULT_KEY, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
