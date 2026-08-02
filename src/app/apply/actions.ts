// src/app/apply/actions.ts
"use server";

/**
 * Lead persistence for /apply — POSTs to the jlos-quickstart-ec housing-inquiries API
 * (server-to-server, so the EC route's same-origin check passes: no Origin header).
 *
 * Design decisions (2026-08-02):
 * - NO new table / migration: the existing `housing_inquiries` schema is reused.
 *   Fields it has columns for map directly; rooms-specific context (property,
 *   nationality, gender, visa status, work/school location, second contact) is
 *   packed into the structured `message` block, visible in /admin/housing-inquiries.
 * - The lead is saved at form submit. DM ("Chat with JLOS") is shown AFTER success
 *   as an accelerator only — a lead is never lost by skipping the chat.
 * - submissionId comes from the client (one per form mount) so retries are
 *   idempotent on the EC side (unique submission_id → duplicate = safe success).
 * - No PII is logged here.
 */

const LEADS_ENDPOINT =
  process.env.ROOMS_LEADS_ENDPOINT ||
  "https://jlos-quickstart-ec.vercel.app/api/housing-inquiries";

export type ApplyResult =
  | { ok: true }
  | { ok: false; errors?: Record<string, string>; error?: string };

export interface ApplyPayload {
  submissionId: string;
  name: string;
  contactMethod: "email" | "whatsapp" | "messenger";
  contactValue: string;
  secondContact: string;
  nationality: string;
  gender: string;
  visaStatus: string;
  moveInDate: string;
  stayLength: string;
  workSchoolLocation: string;
  currentLocation: string;
  monthlyBudgetYen: string;
  numberOfResidents: string;
  additionalRequest: string;
  contactConsent: boolean;
  // property context (auto-filled, non-PII)
  propertySlug: string;
  propertyName: string;
  listingId: string;
  propertyArea: string;
  rentDisplay: string;
  propertyUrl: string;
  // attribution
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
}

const MAX_MESSAGE = 2000;

function buildMessage(p: ApplyPayload): string {
  const lines = [
    "[JLOS Rooms application]",
    `Property: ${p.propertyName} (${p.listingId})`,
    `Rent: ${p.rentDisplay}`,
    `URL: ${p.propertyUrl}`,
    "---",
    p.nationality ? `Nationality: ${p.nationality}` : null,
    p.gender ? `Gender: ${p.gender}` : null,
    p.visaStatus ? `Visa status: ${p.visaStatus}` : null,
    p.workSchoolLocation ? `Work/School location: ${p.workSchoolLocation}` : null,
    p.secondContact ? `Second contact: ${p.secondContact}` : null,
  ].filter(Boolean) as string[];

  if (p.additionalRequest) {
    lines.push("---", "Additional request:", p.additionalRequest);
  }
  const message = lines.join("\n");
  return message.length > MAX_MESSAGE ? `${message.slice(0, MAX_MESSAGE - 1)}…` : message;
}

export async function submitApplication(payload: ApplyPayload): Promise<ApplyResult> {
  // Minimal server-side shape check; the EC API is the validation authority.
  if (!payload || typeof payload !== "object") return { ok: false, error: "Invalid request." };
  if (!payload.contactConsent) {
    return { ok: false, errors: { contactConsent: "Your consent is required to continue" } };
  }

  const body = {
    submissionId: payload.submissionId,
    name: payload.name,
    contactMethod: payload.contactMethod,
    contactValue: payload.contactValue,
    currentLocation: payload.currentLocation,
    moveInDate: payload.moveInDate || null,
    preferredArea: `${payload.propertyArea} — ${payload.propertyName} (${payload.listingId})`.slice(0, 500),
    monthlyBudgetYen: payload.monthlyBudgetYen,
    stayLength: payload.stayLength,
    numberOfResidents: payload.numberOfResidents || "1",
    message: buildMessage(payload),
    contactConsent: true,
    sourcePath: `/apply?property=${payload.propertySlug}`.slice(0, 300),
    utmSource: payload.utmSource,
    utmMedium: payload.utmMedium,
    utmCampaign: payload.utmCampaign,
  };

  try {
    const res = await fetch(LEADS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    if (res.ok) return { ok: true };

    if (res.status === 400) {
      const data = (await res.json().catch(() => null)) as { errors?: Record<string, string> } | null;
      if (data?.errors) return { ok: false, errors: data.errors };
      return { ok: false, error: "Please check your input and try again." };
    }
    return { ok: false, error: "We could not send your application. Please try again." };
  } catch {
    return { ok: false, error: "We could not send your application. Please check your connection and try again." };
  }
}
