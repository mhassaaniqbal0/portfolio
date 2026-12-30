// A project counts as live only when both its page and its API answer.
const checks = {
  bloodlink: ["https://bloodlink-beta-mauve.vercel.app", "https://bloodlinkapi-production.up.railway.app/health"],
  shopsmart: ["https://shopsmart-pk.vercel.app", "https://shopsmart-backend-puce.vercel.app/api/health"],
};

export const dynamic = "force-dynamic";
export const maxDuration = 15;

const answers = (url: string) =>
  fetch(url, { signal: AbortSignal.timeout(10_000), cache: "no-store" }).then(
    (res) => res.ok,
    () => false,
  );

export async function GET() {
  const entries = await Promise.all(
    Object.entries(checks).map(async ([slug, urls]) => [slug, (await Promise.all(urls.map(answers))).every(Boolean)] as const),
  );
  return Response.json(Object.fromEntries(entries), {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
  });
}
