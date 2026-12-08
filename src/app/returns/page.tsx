import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Info, RotateCcw } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, COMPANY_NAME } from "@/lib/format";

export const metadata: Metadata = {
  title: "Returns & Refunds Policy (Draft)",
  description: `Pre-launch UK returns and refunds framework for ${COMPANY_NAME}.`,
};

export default function ReturnsPage() {
  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-6 max-w-4xl">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold" style={{ color: "var(--ink)" }}>
          Returns &amp; Refunds
        </span>
      </nav>

      <div>
        <span className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1" style={{ color: "var(--accent-text)" }}>
          Pre-Launch Draft Policy
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Returns &amp; Refunds</h1>
      </div>

      <div
        className="rounded-[14px] border p-4 flex items-start gap-3 text-sm"
        style={{ background: "rgba(255, 138, 0, 0.09)", borderColor: "var(--orange)" }}
      >
        <Info className="w-5 h-5 shrink-0 text-[var(--accent-text)] mt-0.5" aria-hidden="true" />
        <p className="m-0">
          <strong>Pre-Launch Notice:</strong> A verified UK returns warehouse address and RMA
          portal email will be published before live orders open. No online payments are processed on
          this preview website.
        </p>
      </div>

      <article className="glass-layered rounded-[18px] p-6 sm:p-8 flex flex-col gap-4 text-sm sm:text-base leading-relaxed">
        <div className="flex items-center gap-2.5">
          <RotateCcw className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
          <h2 className="text-xl font-extrabold m-0">Planned UK Consumer Return Rights</h2>
        </div>

        <p className="m-0" style={{ color: "var(--muted)" }}>
          In line with UK consumer protection legislation, {COMPANY_NAME} intends to offer a clear
          30-day return window for unused, undamaged items in original packaging once online orders
          commence, plus prompt remedies in the event of transit damage or faulty goods.
        </p>

        <p className="m-0" style={{ color: "var(--muted)" }}>
          When live sales begin, refunds will be issued in GBP (&pound;) to the original payment
          method once returned items are inspected. For pre-launch enquiries please reach us on{" "}
          {BUSINESS_PHONE_DISPLAY}.
        </p>
      </article>
    </div>
  );
}
