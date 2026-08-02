// src/components/ApplyForm.tsx
"use client";

/**
 * /apply application form (2026-08-02 housing funnel spec).
 *
 * - Property context arrives as props (auto-inserted; the visitor never retypes it).
 * - Light client-side checks only; the EC housing-inquiries API is authoritative.
 * - Passport-grade documents are deliberately NOT collected at this stage.
 * - Lead is SAVED on submit (server action → Supabase via EC API). The success view
 *   then offers "Chat with JLOS" as an optional accelerator.
 * - Analytics: `application_start` once on first interaction, `application_submit`
 *   on confirmed save. Property attributes only — no PII to analytics.
 */

import { useMemo, useRef, useState } from "react";
import type { Property } from "../types/property";
import { storedUtm, trackHousing } from "../lib/analytics";
import { submitApplication, type ApplyResult } from "../app/apply/actions";

const STAY_LENGTHS = [
  ["less_than_1_month", "Less than 1 month"],
  ["1_to_3_months", "1–3 months"],
  ["4_to_6_months", "4–6 months"],
  ["7_to_12_months", "7–12 months"],
  ["more_than_1_year", "More than 1 year"],
  ["not_sure", "Not sure"],
] as const;

const VISA_OPTIONS = [
  "Student",
  "Work visa",
  "Working Holiday",
  "Dependent",
  "Permanent Resident / Spouse",
  "Tourist (visa-free stay)",
  "Other / Not sure",
] as const;

const GENDER_OPTIONS = ["Female", "Male", "Other", "Prefer not to say"] as const;

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "growthpath.japan.desk@gmail.com";
const DM_URL = process.env.NEXT_PUBLIC_JLOS_DM_URL || "";

const inputCls =
  "w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none text-base bg-white";
const labelCls = "block text-sm font-bold text-gray-800 mb-1.5";
const errCls = "text-sm text-red-600 mt-1";

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className={labelCls}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
      {error && <p className={errCls}>{error}</p>}
    </div>
  );
}

export default function ApplyForm({ property }: { property: Property }) {
  const submissionId = useMemo(() => crypto.randomUUID(), []);
  const startedRef = useRef(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    contactMethod: "email" as "email" | "whatsapp" | "messenger",
    nationality: "",
    gender: "",
    visaStatus: "",
    moveInDate: "",
    stayLength: "",
    workSchoolLocation: "",
    currentLocation: "",
    monthlyBudgetYen: "",
    numberOfResidents: "1",
    additionalRequest: "",
    contactConsent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [topError, setTopError] = useState<string | null>(null);

  const analyticsProps = {
    property_id: property.id,
    property_slug: property.public_slug,
    listing_id: property.jlos_listing_id,
    area: property.area,
    rent: property.rent,
  };

  const markStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackHousing("application_start", analyticsProps);
    }
  };

  const set = (key: keyof typeof form) => (value: string | boolean) => {
    markStarted();
    setForm((f) => ({ ...f, [key]: value }));
  };

  const validate = (): Record<string, string> => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Please enter a valid email address";
    if (form.contactMethod !== "email" && !form.phone.trim())
      e.phone = "Please enter the contact you chose above";
    if (!form.currentLocation.trim()) e.currentLocation = "Please tell us where you are now";
    if (!form.stayLength) e.stayLength = "Please choose a length of stay";
    const budget = Number(form.monthlyBudgetYen);
    if (!form.monthlyBudgetYen || !Number.isFinite(budget) || budget <= 0)
      e.monthlyBudgetYen = "Please enter your monthly budget in yen";
    if (!form.contactConsent) e.contactConsent = "Your consent is required to continue";
    return e;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setTopError(null);
    const clientErrors = validate();
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setSubmitting(true);
    const utm = storedUtm();
    const contactValue = form.contactMethod === "email" ? form.email.trim() : form.phone.trim();
    const secondContact =
      form.contactMethod === "email"
        ? form.phone.trim() && `Phone/WhatsApp/Messenger: ${form.phone.trim()}`
        : `Email: ${form.email.trim()}`;

    const result: ApplyResult = await submitApplication({
      submissionId,
      name: form.name.trim(),
      contactMethod: form.contactMethod,
      contactValue,
      secondContact: secondContact || "",
      nationality: form.nationality.trim(),
      gender: form.gender,
      visaStatus: form.visaStatus,
      moveInDate: form.moveInDate,
      stayLength: form.stayLength,
      workSchoolLocation: form.workSchoolLocation.trim(),
      currentLocation: form.currentLocation.trim(),
      monthlyBudgetYen: form.monthlyBudgetYen,
      numberOfResidents: form.numberOfResidents,
      additionalRequest: form.additionalRequest.trim(),
      contactConsent: form.contactConsent,
      propertySlug: property.public_slug,
      propertyName: property.jlos_listing_name,
      listingId: property.jlos_listing_id,
      propertyArea: property.area,
      rentDisplay: property.display_monthly_total,
      propertyUrl: typeof window !== "undefined" ? `${window.location.origin}/rooms/${property.public_slug}` : `/rooms/${property.public_slug}`,
      utmSource: utm.utm_source,
      utmMedium: utm.utm_medium,
      utmCampaign: utm.utm_campaign,
    });
    setSubmitting(false);

    if (result.ok) {
      trackHousing("application_submit", analyticsProps);
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (result.errors) {
      // EC field names → local field names where they differ.
      const mapped: Record<string, string> = {};
      for (const [k, v] of Object.entries(result.errors)) {
        if (k === "contactValue") mapped[form.contactMethod === "email" ? "email" : "phone"] = v;
        else mapped[k] = v;
      }
      setErrors(mapped);
    }
    setTopError(result.error ?? "Please check the highlighted fields.");
  };

  if (done) {
    const dmMessage = [
      "Hi JLOS, I just sent an application.",
      "",
      `Property: ${property.jlos_listing_name}`,
      `Property ID: ${property.jlos_listing_id}`,
      `Name: ${form.name.trim()}`,
    ].join("\n");
    const chatHref = DM_URL
      ? DM_URL.startsWith("https://wa.me/")
        ? `${DM_URL}${DM_URL.includes("?") ? "&" : "?"}text=${encodeURIComponent(dmMessage)}`
        : DM_URL
      : `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Application follow-up: ${property.jlos_listing_id}`)}&body=${encodeURIComponent(dmMessage)}`;

    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-8 md:p-12 text-center shadow-sm">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-black text-gray-900 mb-3">Application received</h1>
        <p className="text-gray-600 mb-2">
          Thank you, {form.name.trim() || "friend"}. Your application for{" "}
          <span className="font-bold">{property.jlos_listing_name}</span> ({property.jlos_listing_id}) has been saved.
        </p>
        <p className="text-gray-600 mb-8">Our team will contact you within 1–2 business days.</p>

        <div className="border-t border-gray-100 pt-8">
          <p className="text-sm text-gray-500 mb-4">Want a faster reply? Chat with us directly — your application is already saved either way.</p>
          <a
            href={chatHref}
            target={DM_URL ? "_blank" : undefined}
            rel={DM_URL ? "noopener noreferrer" : undefined}
            onClick={() => trackHousing("room_dm_click", { ...analyticsProps, channel: DM_URL ? "dm_link" : "mailto" })}
            className="inline-flex items-center justify-center bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-10 rounded-lg shadow-md transition text-lg"
          >
            Chat with JLOS
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      {topError && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 font-medium">{topError}</div>
      )}

      {/* Contact */}
      <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 space-y-5 shadow-sm">
        <h2 className="text-lg font-black text-gray-900 uppercase tracking-wider">Your contact</h2>
        <Field label="Name" required error={errors.name}>
          <input className={inputCls} value={form.name} onChange={(e) => set("name")(e.target.value)} autoComplete="name" />
        </Field>
        <Field label="Email" required error={errors.email}>
          <input className={inputCls} type="email" value={form.email} onChange={(e) => set("email")(e.target.value)} autoComplete="email" />
        </Field>
        <Field label="Phone / WhatsApp / Messenger" error={errors.phone}>
          <input
            className={inputCls}
            value={form.phone}
            onChange={(e) => set("phone")(e.target.value)}
            placeholder="+81 90 1234 5678 or Messenger ID"
          />
        </Field>
        <Field label="Preferred way to contact you">
          <div className="flex gap-2">
            {(["email", "whatsapp", "messenger"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => set("contactMethod")(m)}
                className={`flex-1 py-2.5 rounded-lg border text-sm font-bold capitalize transition ${
                  form.contactMethod === m
                    ? "border-blue-700 bg-blue-50 text-blue-700"
                    : "border-gray-300 bg-white text-gray-600 hover:border-gray-400"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </Field>
      </section>

      {/* About you */}
      <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 space-y-5 shadow-sm">
        <h2 className="text-lg font-black text-gray-900 uppercase tracking-wider">About you</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Nationality">
            <input className={inputCls} value={form.nationality} onChange={(e) => set("nationality")(e.target.value)} />
          </Field>
          <Field label="Gender">
            <select className={inputCls} value={form.gender} onChange={(e) => set("gender")(e.target.value)}>
              <option value="">Select…</option>
              {GENDER_OPTIONS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </Field>
          <Field label="Visa status">
            <select className={inputCls} value={form.visaStatus} onChange={(e) => set("visaStatus")(e.target.value)}>
              <option value="">Select…</option>
              {VISA_OPTIONS.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </Field>
          <Field label="Current location" required error={errors.currentLocation}>
            <input className={inputCls} value={form.currentLocation} onChange={(e) => set("currentLocation")(e.target.value)} placeholder="e.g. Vietnam / already in Tokyo" />
          </Field>
        </div>
      </section>

      {/* Your stay */}
      <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 space-y-5 shadow-sm">
        <h2 className="text-lg font-black text-gray-900 uppercase tracking-wider">Your stay</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Desired move-in date" error={errors.moveInDate}>
            <input className={inputCls} type="date" value={form.moveInDate} onChange={(e) => set("moveInDate")(e.target.value)} />
          </Field>
          <Field label="Expected length of stay" required error={errors.stayLength}>
            <select className={inputCls} value={form.stayLength} onChange={(e) => set("stayLength")(e.target.value)}>
              <option value="">Select…</option>
              {STAY_LENGTHS.map(([v, label]) => (
                <option key={v} value={v}>{label}</option>
              ))}
            </select>
          </Field>
          <Field label="Work / School location">
            <input className={inputCls} value={form.workSchoolLocation} onChange={(e) => set("workSchoolLocation")(e.target.value)} placeholder="e.g. Shibuya office / Waseda University" />
          </Field>
          <Field label="Monthly budget (yen)" required error={errors.monthlyBudgetYen}>
            <input className={inputCls} type="number" min="1" step="1000" value={form.monthlyBudgetYen} onChange={(e) => set("monthlyBudgetYen")(e.target.value)} placeholder="e.g. 60000" />
          </Field>
          <Field label="Number of residents" error={errors.numberOfResidents}>
            <select className={inputCls} value={form.numberOfResidents} onChange={(e) => set("numberOfResidents")(e.target.value)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={String(n)}>{n}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Additional request" error={errors.message}>
          <textarea
            className={inputCls}
            rows={4}
            value={form.additionalRequest}
            onChange={(e) => set("additionalRequest")(e.target.value)}
            placeholder="Anything we should know? (roommate preference, pets, arrival flight, …)"
          />
        </Field>
      </section>

      {/* Consent + submit */}
      <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.contactConsent}
            onChange={(e) => set("contactConsent")(e.target.checked)}
            className="mt-1.5 w-5 h-5 accent-blue-700"
          />
          <span className="text-sm text-gray-700 leading-relaxed">
            I agree that JLOS (GrowthPath Inc.) contacts me about this application and stores the
            information above to arrange my housing. No payment is requested at this step.
          </span>
        </label>
        {errors.contactConsent && <p className={errCls}>{errors.contactConsent}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full bg-blue-700 hover:bg-blue-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-black py-4 px-6 rounded-lg shadow-md transition text-lg"
        >
          {submitting ? "Sending…" : "Submit application"}
        </button>
        <p className="text-xs text-gray-400 mt-3 text-center">
          Availability is confirmed after submission. The room is not reserved until payment is confirmed.
        </p>
      </section>
    </form>
  );
}
