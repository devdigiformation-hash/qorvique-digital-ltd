import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-16 text-center flex flex-col items-center gap-4">
      <span
        className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
        style={{ background: "rgba(255, 138, 0, 0.14)", color: "var(--accent-text)" }}
      >
        Page Not Found
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold">We couldn&apos;t find that page</h1>
      <p className="text-sm sm:text-base max-w-[44ch] m-0" style={{ color: "var(--muted)" }}>
        The link may have moved or is not part of the seven QORVIQUE departments.
      </p>
      <div className="flex flex-wrap gap-3 mt-2">
        <Link href="/" className="q-btn q-btn-primary text-sm">
          Back to Homepage
        </Link>
        <Link href="/shop" className="q-btn q-btn-ghost text-sm">
          Browse All Products
        </Link>
      </div>
    </div>
  );
}
