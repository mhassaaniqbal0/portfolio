import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-svh flex-col items-start justify-center">
      <h1 className="text-4xl font-medium tracking-tight">404, page not found</h1>
      <p className="mt-4 text-second">The page may have moved, or the link has a typo</p>
      <Link href="/" className="button button-main mt-8">Back to the start</Link>
    </main>
  );
}
