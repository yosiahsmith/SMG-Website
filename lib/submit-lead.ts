export type LeadResult = { ok: true } | { ok: false; error: string };

const FALLBACK =
  "We could not send your message. Please try again or email outreach@solomedia.group.";

export async function submitLead(input: Record<string, string> | FormData): Promise<LeadResult> {
  const isForm = typeof FormData !== "undefined" && input instanceof FormData;
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: isForm
        ? { Accept: "application/json" }
        : { "Content-Type": "application/json", Accept: "application/json" },
      body: isForm ? input : JSON.stringify(input),
    });
    let data: { ok?: boolean; error?: string } = {};
    try {
      data = await res.json();
    } catch {
      data = {};
    }
    if (res.ok && data.ok) return { ok: true };
    return { ok: false, error: data.error || FALLBACK };
  } catch {
    return { ok: false, error: FALLBACK };
  }
}
