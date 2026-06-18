import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  company: z.string().trim().min(2).max(140),
  priority: z.string().trim().min(10).max(1500),
  urgency: z.string().trim().min(1).max(80)
});

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid contact request." }, { status: 400 });
  }

  return NextResponse.json({
    message: "Contact request received.",
    received: true
  });
}
