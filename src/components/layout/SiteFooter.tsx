import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import {
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  BUSINESS_WHATSAPP_URL,
  COMPANY_NAME,
} from "@/lib/format";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function SiteFooter() {
  return (
    <footer
      className="mt-16 text-[#C4D4E8]"
      style={{ background: "var(--navy-deep)" }}
    >
      <div className="wrap py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-8 lg:gap-10">
        {/* Column 1: Brand Identity & Verified Contact */}
        <div className="flex flex-col gap-4">
          <BrandLogo variant="inverse" />
          <p className="text-[0.9rem] leading-relaxed text-[#BFD0E6] max-w-[38ch] m-0">
            Everyday homeware, storage, stationery and practical accessories curated for modern
            British living by <strong>{COMPANY_NAME}</strong>.
          </p>

          <div className="flex flex-col gap-2 text-[0.9rem]">
            <a
              href={BUSINESS_PHONE_TEL}
              className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#FFA333] w-fit"
            >
              <Phone className="w-4 h-4 text-[#FFA333]" aria-hidden="true" />
              <span>{BUSINESS_PHONE_DISPLAY}</span>
            </a>

            <a
              href={BUSINESS_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#FFA333] w-fit"
            >
              <MessageCircle className="w-4 h-4 text-[#7BD8A4]" aria-hidden="true" />
              <span>WhatsApp: {BUSINESS_PHONE_DISPLAY}</span>
            </a>
          </div>

          <p className="text-[0.78rem] text-[#9BB2CE] m-0">
            Company email, registered office address, Companies House number &amp; VAT status:
            pending verification prior to full launch.
          </p>
        </div>

        {/* Column 2: Shop Departments */}
        <div>
          <h3
            className="text-white text-[0.94rem] font-bold mb-3.5"
            style={{ color: "#FFFFFF" }}
          >
            Shop Departments
          </h3>
          <ul className="list-none p-0 m-0 flex flex-col gap-2 text-[0.88rem]">
            <li>
              <Link href="/shop" className="hover:text-white transition-colors">
                All Products (35)
              </Link>
            </li>
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/category/${cat.slug}`}
                  className="hover:text-white transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Company & Account Preview */}
        <div>
          <h3
            className="text-white text-[0.94rem] font-bold mb-3.5"
            style={{ color: "#FFFFFF" }}
          >
            Company
          </h3>
          <ul className="list-none p-0 m-0 flex flex-col gap-2 text-[0.88rem]">
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About QORVIQUE
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/wishlist" className="hover:text-white transition-colors">
                Saved Wishlist
              </Link>
            </li>
            <li>
              <Link href="/basket" className="hover:text-white transition-colors">
                Shopping Basket
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="hover:text-white transition-colors">
                Checkout Availability
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Policies & Help */}
        <div>
          <h3
            className="text-white text-[0.94rem] font-bold mb-3.5"
            style={{ color: "#FFFFFF" }}
          >
            Help &amp; Policies
          </h3>
          <ul className="list-none p-0 m-0 flex flex-col gap-2 text-[0.88rem]">
            <li>
              <Link href="/shipping" className="hover:text-white transition-colors">
                Delivery &amp; Shipping
              </Link>
            </li>
            <li>
              <Link href="/returns" className="hover:text-white transition-colors">
                Returns &amp; Refunds
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-white transition-colors">
                Common Questions
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Preview Disclaimer Bar */}
      <div className="border-t border-white/10">
        <div className="wrap py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[0.8rem] text-[#9BB2CE]">
          <p className="m-0">
            &copy; {new Date().getFullYear()} {COMPANY_NAME}. Primary Market: United Kingdom &bull;
            Currency: GBP (&pound;).
          </p>
          <p className="m-0">
            Demonstration catalogue preview &mdash; online payment checkout is not active yet.
          </p>
        </div>
      </div>
    </footer>
  );
}
