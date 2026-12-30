"use client";

import { useEffect, useState } from "react";
import type { Slug } from "@/lib/data";

type Result = Record<Slug, boolean>;
let request: Promise<Result> | undefined;

const load = () =>
  (request ??= fetch("/api/status").then((res) => {
    if (!res.ok) throw new Error("status check failed");
    return res.json();
  }));

export function LiveStatus({ slug }: { slug: Slug }) {
  const [up, setUp] = useState<boolean | null | undefined>();

  useEffect(() => {
    let active = true;
    load().then(
      (result) => active && setUp(result[slug]),
      () => {
        request = undefined;
        if (active) setUp(null);
      },
    );
    return () => {
      active = false;
    };
  }, [slug]);

  const text =
    up === undefined ? "Checking if it’s up" : up === null ? "Couldn’t check right now" : up ? "Live, just checked" : "Not answering right now";
  return (
    <span className="inline-flex items-center gap-2 text-sm text-second" role="status">
      <span className={`size-2 rounded-full transition-colors duration-300 ${up ? "bg-live" : up === false ? "bg-down" : "bg-muted"}`} />
      {text}
    </span>
  );
}
