import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Info } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, COMPANY_NAME } from "@/lib/format";

export const metadata: Metadata = {
  title: "Terms & Conditions (Pre-Launch)",
  description: `Pre-launch website terms and demonstration catalogue notice for ${COMPANY_NAME}.`,
};

export default function TermsPage() {
  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-6 max-w-4xl">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold" style={{ color: "var(--ink)" }}>
          Terms &amp; Conditions
        </span>
      </nav>

      <div>
        <span className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1" style={{ color: "var(--accent-text)" }}>
          Pre-Launch Website Terms
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Terms &amp; Conditions</h1>
      </div>

      <div
        className="rounded-[14px] border p-4 flex items-start gap-3 text-sm"
        style={{ background: "rgba(255, 138, 0, 0.09)", borderColor: "var(--orange)" }}
      >
        <Info className="w-5 h-5 shrink-0 text-[var(--accent-text)] mt-0.5" aria-hidden="true" />
        <p className="m-0">
          <strong>Corporate Details Pending:</strong> Official registered office address, Companies
          House registration number and VAT number for {COMPANY_NAME} will be inserted into these
          terms once verified ahead of commercial launch.
        </p>
      </div>

      <article className="glass-layered rounded-[18px] p-6 sm:p-8 flex flex-col gap-5 text-sm sm:text-base leading-relaxed">
        <section>
          <h2 className="text-lg font-extrabold mb-1.5">1. Demonstration Catalogue Nature</h2>
          <p className="m-0" style={{ color: "var(--muted)" }}>
            All products, images, descriptions and GBP (&pound;) guide prices displayed on this
            site currently form an informational pre-launch preview for {COMPANY_NAME}. Nothing on
            this preview website constitutes a binding offer for online sale while automated
            payment checkout remains disabled.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold mb-1.5">2. Orders &amp; Availability</h2>
          <p className="m-0" style={{ color: "var(--muted)" }}>
            No purchase contract is formed by adding items to your browser basket or wishlist.
            Direct product availability enquiries can be discussed directly with {COMPANY_NAME}{" "}
            on {BUSINESS_PHONE_DISPLAY}.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold mb-1.5">3. Intellectual Property</h2>
          <p className="m-0" style={{ color: "var(--muted)" }}>
            The QORVIQUE name, typographic identity and site compilation belong to {COMPANY_NAME}.
          </p>
        </section>
      </article>
    </div>
  );
}
