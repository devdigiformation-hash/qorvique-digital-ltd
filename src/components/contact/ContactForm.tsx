"use client";

import React, { useState } from "react";
import { Check, Copy, MessageCircle, Phone } from "lucide-react";
import {
  buildWhatsAppUrl,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  COMPANY_NAME,
} from "@/lib/format";

export function ContactForm() {
  const [name, setName] = useState("");
  const [town, setTown] = useState("");
  const [topic, setTopic] = useState("Product Availability Enquiry");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [preparedText, setPreparedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please enter your name and enquiry message before continuing.");
      return;
    }
    setError(null);
    const formatted = [
      `Hello ${COMPANY_NAME},`,
      `Name: ${name.trim()}`,
      town.trim() ? `UK Location: ${town.trim()}` : null,
      `Topic: ${topic}`,
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    setPreparedText(formatted);
  }

  async function handleCopy() {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable on non-secure origins
    }
  }

  return (
    <div className="glass-layered rounded-[16px] p-6">
      <h2 className="text-xl font-extrabold mb-1.5">Prepare a Direct Enquiry</h2>
      <p className="text-sm mb-5" style={{ color: "var(--muted)" }}>
        Automated web email dispatch is pending verification of our official company email
        address. Complete this quick form to format your enquiry for direct WhatsApp messaging to{" "}
        <strong>{BUSINESS_PHONE_DISPLAY}</strong>.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-bold mb-1.5">
              Your Name *
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex Taylor"
              className="w-full rounded-[10px] border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--orange)]"
              style={{
                background: "var(--card)",
                borderColor: "var(--line)",
                color: "var(--ink)",
              }}
            />
          </div>

          <div>
            <label htmlFor="contact-town" className="block text-sm font-bold mb-1.5">
              UK City / Postcode Area (optional)
            </label>
            <input
              id="contact-town"
              type="text"
              value={town}
              onChange={(e) => setTown(e.target.value)}
              placeholder="e.g. Manchester, M1"
              className="w-full rounded-[10px] border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--orange)]"
              style={{
                background: "var(--card)",
                borderColor: "var(--line)",
                color: "var(--ink)",
              }}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-topic" className="block text-sm font-bold mb-1.5">
            Enquiry Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-[10px] border px-3.5 py-2.5 text-sm outline-none cursor-pointer focus:border-[var(--orange)]"
            style={{
              background: "var(--card)",
              borderColor: "var(--line)",
              color: "var(--ink)",
            }}
          >
            <option value="Product Availability Enquiry">Product Availability Enquiry</option>
            <option value="Pre-Launch Basket / Shortlist Question">
              Pre-Launch Basket / Shortlist Question
            </option>
            <option value="UK Trade or Bulk Supply">UK Trade or Bulk Supply</option>
            <option value="General Customer Support">General Customer Support</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-bold mb-1.5">
            Message *
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share product names, SKUs or any questions you have..."
            className="w-full rounded-[10px] border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--orange)]"
            style={{
              background: "var(--card)",
              borderColor: "var(--line)",
              color: "var(--ink)",
            }}
          />
        </div>

        {error && (
          <p role="alert" className="text-sm font-semibold text-[#B42318] m-0">
            {error}
          </p>
        )}

        <button type="submit" className="q-btn q-btn-primary w-full sm:w-fit">
          Prepare Enquiry Message
        </button>
      </form>

      {preparedText && (
        <div
          role="region"
          aria-label="Formatted enquiry preview"
          className="mt-6 rounded-[14px] border p-4 flex flex-col gap-3"
          style={{
            background: "var(--ok-bg)",
            borderColor: "var(--ok)",
          }}
        >
          <p className="text-sm font-bold m-0" style={{ color: "var(--ok)" }}>
            Enquiry formatted — choose how to send directly to {COMPANY_NAME}:
          </p>
          <pre
            className="m-0 whitespace-pre-wrap text-xs sm:text-sm font-sans p-3 rounded-[10px] border"
            style={{
              background: "var(--card)",
              borderColor: "var(--line)",
              color: "var(--ink)",
            }}
          >
            {preparedText}
          </pre>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={buildWhatsAppUrl(preparedText)}
              target="_blank"
              rel="noopener noreferrer"
              className="q-btn q-btn-primary text-sm"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="q-btn q-btn-ghost text-sm"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Message</span>
                </>
              )}
            </button>

            <a href={BUSINESS_PHONE_TEL} className="q-btn q-btn-navy text-sm">
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {BUSINESS_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
