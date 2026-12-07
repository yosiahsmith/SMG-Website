import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const TO = "outreach@solomedia.group";
const MAX_FIELD = 2000;
const MAX_FIELDS = 40;
const MAX_RESUME_BYTES = 2 * 1024 * 1024;

export const runtime = "nodejs";

function textValue(value: FormDataEntryValue | unknown): string {
  if (typeof value === "string") return value;
  return "";
}

function isUpload(value: FormDataEntryValue): value is File {
  return typeof value === "object" && value !== null && "arrayBuffer" in value && "size" in value;
}

export async function POST(req: Request) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    return NextResponse.json(
      {
        ok: false,
        error: "Email is not configured yet. Please email outreach@solomedia.group or try again later.",
      },
      { status: 503 },
    );
  }

  const fields: Record<string, string> = {};
  let resume: { filename: string; content: Buffer; contentType: string } | undefined;

  const contentType = req.headers.get("content-type") || "";
  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      if (textValue(form.get("botcheck")).trim()) {
        return NextResponse.json({ ok: true });
      }
      for (const [key, value] of form.entries()) {
        if (key === "botcheck") continue;
        if (Object.keys(fields).length >= MAX_FIELDS && key !== "resume") break;
        if (key === "resume" && isUpload(value) && value.size > 0) {
          if (value.size > MAX_RESUME_BYTES) {
            return NextResponse.json(
              { ok: false, error: "Resume must be 2 MB or smaller." },
              { status: 400 },
            );
          }
          const filename = (value.name || "resume").replace(/[^\w.\-]+/g, "_").slice(0, 80) || "resume";
          resume = {
            filename,
            content: Buffer.from(await value.arrayBuffer()),
            contentType: value.type || "application/octet-stream",
          };
          continue;
        }
        if (typeof value === "string") {
          fields[key] = value.slice(0, MAX_FIELD);
        }
      }
    } else {
      const data = (await req.json()) as Record<string, unknown>;
      if (textValue(data.botcheck).trim()) {
        return NextResponse.json({ ok: true });
      }
      for (const [key, value] of Object.entries(data)) {
        if (key === "botcheck" || value == null) continue;
        if (Object.keys(fields).length >= MAX_FIELDS) break;
        fields[key] = String(value).slice(0, MAX_FIELD);
      }
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "We could not read that submission. Please try again." },
      { status: 400 },
    );
  }

  const email = (fields.email || "").trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const source = (fields.source || "website").slice(0, 80);
  const name = (fields.name || email).slice(0, 80);
  const text = Object.entries(fields)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");

  try {
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
    });
    await transport.sendMail({
      from: `"solomedia.group" <${user}>`,
      to: TO,
      replyTo: email,
      subject: `New ${source} lead: ${name}`,
      text,
      attachments: resume
        ? [{ filename: resume.filename, content: resume.content, contentType: resume.contentType }]
        : undefined,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("lead email failed", err instanceof Error ? err.message : "unknown error");
    return NextResponse.json(
      {
        ok: false,
        error: "We could not send your message. Please email outreach@solomedia.group or try again.",
      },
      { status: 502 },
    );
  }
}
