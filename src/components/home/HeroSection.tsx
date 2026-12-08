import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BUSINESS_WHATSAPP_URL, COMPANY_NAME } from "@/lib/format";
import { AmbientHeroVideo } from "@/components/home/AmbientHeroVideo";

export function HeroSection() {
  return (
    <section className="q-hero" aria-label={`${COMPANY_NAME} showcase`}>
      <div className="q-hero-glow" aria-hidden="true" />

      <div className="wrap relative z-10 py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] gap-8 lg:gap-10 items-center">
        {/* Left column */}
        <div className="flex flex-col items-start gap-5">
          <span className="glass-crystal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[0.78rem] font-bold tracking-wide text-[#F5F7FA]">
            <span className="w-2 h-2 rounded-full bg-[#FF8A00]" aria-hidden="true" />
            United Kingdom Storefront Preview &bull; GBP (&pound;)
          </span>

          <h1
            className="font-extrabold tracking-[-0.03em] leading-[1.06]"
            style={{
              fontSize: "clamp(2.05rem, 4.2vw, 3.25rem)",
              color: "#FFFFFF",
            }}
          >
            Everyday homeware &amp; living{" "}
            <span style={{ color: "var(--orange-on-dark)" }}>
              built for UK clarity.
            </span>
          </h1>

          <p className="text-[#DCE7F5] text-base sm:text-[1.06rem] leading-relaxed max-w-[49ch] m-0">
            Discover seven structured departments spanning kitchen prep, calm home storage, study
            organisation, outdoor care and modern workspace tools curated by{" "}
            <strong className="text-white">{COMPANY_NAME}</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link href="/shop" className="q-btn q-btn-primary">
              <span>Shop All 35 Products</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={BUSINESS_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="q-btn glass-crystal q-btn-glass-hero"
            >
              <MessageCircle className="w-4 h-4 text-[#7BD8A4]" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>

          <div className="w-full grid grid-cols-3 gap-2.5 sm:gap-3 pt-2">
            <div className="glass-dark rounded-[14px] px-3.5 py-3">
              <div
                className="text-lg sm:text-2xl font-extrabold"
                style={{ color: "#FFFFFF" }}
              >
                7
              </div>
              <div className="text-[0.74rem] sm:text-[0.8rem] text-[#C4D4E8] leading-snug">
                Core UK departments
              </div>
            </div>

            <div className="glass-dark rounded-[14px] px-3.5 py-3">
              <div
                className="text-lg sm:text-2xl font-extrabold"
                style={{ color: "var(--orange-on-dark)" }}
              >
                &pound;7.49+
              </div>
              <div className="text-[0.74rem] sm:text-[0.8rem] text-[#C4D4E8] leading-snug">
                Demonstration GBP guides
              </div>
            </div>

            <div className="glass-dark rounded-[14px] px-3.5 py-3">
              <div
                className="text-lg sm:text-2xl font-extrabold"
                style={{ color: "#FFFFFF" }}
              >
                UK
              </div>
              <div className="text-[0.74rem] sm:text-[0.8rem] text-[#C4D4E8] leading-snug">
                Direct WhatsApp support
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Ambient looping video showcase + reduced-motion static visual */}
        <div className="relative">
          <div className="relative aspect-video w-full rounded-[22px] overflow-hidden border border-white/20 shadow-2xl bg-[#071931]">
            <AmbientHeroVideo />

            <Image
              src="/images/hero/hero-showcase.webp"
              alt="Modern British kitchen with airtight jars, woven basket and brass desk lamp"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="q-hero-reduced-fallback object-cover hidden motion-reduce:block"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#051123]/60 via-transparent to-transparent pointer-events-none"
            />
          </div>

          <Link
            href="/category/home-kitchen"
            className="hidden md:flex items-center justify-between gap-4 glass-crystal rounded-[16px] px-4 py-3 mt-3 text-white hover:bg-white/15 transition-colors"
          >
            <div>
              <span className="block text-[0.72rem] font-bold uppercase tracking-wider text-[#FFA333]">
                Featured Department
              </span>
              <span className="block text-[0.96rem] font-bold">
                Home &amp; Kitchen &mdash; Prep &amp; Pantry Essentials
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-bold shrink-0 text-[#FFA333]">
              Explore <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
