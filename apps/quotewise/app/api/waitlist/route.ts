import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_CASES = new Set(["bathroom-kitchen", "roof-windows-doors", "hvac-plumbing-electrical", "repair", "other"]);

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { email, caseType } = (body ?? {}) as { email?: unknown; caseType?: unknown };

  if (typeof email !== "string" || email.length > 254 || !EMAIL_RE.test(email.trim())) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const normalizedCase =
    typeof caseType === "string" && ALLOWED_CASES.has(caseType) ? caseType : "other";

  // Validation-stage storage: signups are written to the Vercel runtime logs.
  // Swap this for a database (e.g. Supabase) once the idea shows traction.
  console.log(
    JSON.stringify({
      event: "waitlist_signup",
      product: "quotewise",
      email: email.trim().toLowerCase(),
      caseType: normalizedCase,
      at: new Date().toISOString(),
    }),
  );

  return NextResponse.json({ ok: true });
}
