import { appendFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

type Lead = {
  name?: string;
  phone?: string;
  program?: string;
  slot?: string;
};

const csvCell = (v: string) => `"${v.replace(/"/g, '""')}"`;

// Set FORMSPREE_ENDPOINT (e.g. https://formspree.io/f/abcdwxyz) in production
// so enquiries land in a real inbox. Without it, leads are appended to
// data/leads.csv, which works for local dev but does NOT persist on Vercel.
const FORMSPREE_ENDPOINT = process.env.FORMSPREE_ENDPOINT;

export async function POST(request: Request) {
  let lead: Lead;
  try {
    lead = (await request.json()) as Lead;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = (lead.name ?? "").trim();
  const phone = (lead.phone ?? "").replace(/\D/g, "");
  const program = (lead.program ?? "").trim();
  const slot = (lead.slot ?? "").trim();

  if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone)) {
    return Response.json({ ok: false, error: "Invalid name or phone" }, { status: 400 });
  }

  if (FORMSPREE_ENDPOINT) {
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          phone,
          program,
          slot,
          _subject: `New trial enquiry: ${name} (${program || "General"})`,
        }),
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
    } catch {
      return Response.json(
        { ok: false, error: "Could not save your enquiry. Please try WhatsApp instead." },
        { status: 502 }
      );
    }
    return Response.json({ ok: true });
  }

  // Local dev fallback: CSV file (not durable on serverless hosts).
  try {
    const dir = join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    const line =
      [new Date().toISOString(), name, phone, program, slot].map(csvCell).join(",") + "\n";
    await appendFile(join(dir, "leads.csv"), line, "utf8");
  } catch {
    // Never fail the user-facing submit because of local storage.
  }

  return Response.json({ ok: true });
}
