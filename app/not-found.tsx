import type { Metadata } from "next";
import Link from "next/link";
import { btnOutline, btnSolid, container } from "@/lib/ui";

export const metadata: Metadata = { title: "Not found | Yashmit Katekar" };

export default function NotFound() {
  return (
    <main className={`${container} py-24`}>
      <div className="font-heading text-[clamp(6rem,24vw,14rem)] font-extrabold leading-none text-amber-500">404</div>
      <h1 className="mt-4 font-heading text-4xl font-bold">Nothing cooking here</h1>
      <p className="mt-3 max-w-xl text-lg text-muted">
        That page doesn&apos;t exist, or it moved. The projects are a safer bet.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/projects" className={btnSolid}>
          See projects →
        </Link>
        <Link href="/" className={btnOutline}>
          ← Home
        </Link>
      </div>
    </main>
  );
}
