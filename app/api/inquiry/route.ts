/** POST /api/inquiry — project inquiries from the contact page (validated, honeypot, JSON store). */
import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const dynamic = "force-dynamic";
const FILE = path.resolve(process.env.DATA_FILE || "./data/inquiries.json");
const BUDGETS = ["< €25k", "€25–50k", "€50–100k", "€100k+"];
const SERVICES = ["Brand identity", "Digital product", "Websites", "Motion & content"];

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  if (b.website) return NextResponse.json({ message: "Thanks!" });
  const s = (v: unknown, min: number, max: number) => (typeof v === "string" && v.trim().length >= min && v.trim().length <= max ? v.trim() : null);
  const name = s(b.name, 2, 80), company = s(b.company, 0, 120) ?? "", message = s(b.message, 20, 4000);
  const email = typeof b.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email) ? b.email.trim() : null;
  const services = Array.isArray(b.services) ? b.services.filter((x): x is string => SERVICES.includes(x as string)) : [];
  const budget = BUDGETS.includes(b.budget as string) ? (b.budget as string) : null;
  const errors = { name: !name, email: !email, services: !services.length, budget: !budget, message: !message };
  if (Object.values(errors).some(Boolean)) return NextResponse.json({ error: "Please complete the highlighted fields.", fields: errors }, { status: 422 });
  let list: unknown[] = [];
  try { list = JSON.parse(await fs.readFile(FILE, "utf8")); } catch {}
  list.push({ name, email, company, services, budget, message, at: new Date().toISOString() });
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2));
  return NextResponse.json({ message: `Thank you, ${name!.split(" ")[0]}. Mia will reply within two working days.` }, { status: 201 });
}
