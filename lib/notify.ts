// Email alerts for new messages and bookings (server only).
// Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS (and optionally NOTIFY_TO) in .env.local.
// Without them, alerts are skipped and everything still lands in the admin panel.
import nodemailer, { type Transporter } from "nodemailer";
import { site } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";

let transport: Transporter | null | undefined;

function getTransport() {
  if (transport !== undefined) return transport;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.warn("[notify] SMTP not configured; email alerts are off.");
    return (transport = null);
  }
  const port = Number(SMTP_PORT) || 465;
  return (transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    // the defaults wait up to 10 minutes; a visitor may be waiting on this email
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  }));
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type Alert = {
  subject: string;
  fields: [label: string, value: string | undefined][];
  replyTo: string;
  adminPath: "/admin/messages" | "/admin/bookings";
  unsaved?: boolean; // storage failed, so this email is the only copy
};

// Never throws: a failed email must not fail the form submission. Resolves to whether it was sent.
export async function notify({ subject, fields, replyTo, adminPath, unsaved }: Alert): Promise<boolean> {
  const t = getTransport();
  if (!t) return false;
  const rows = fields.filter((f): f is [string, string] => Boolean(f[1]));
  const link = `${siteUrl}${adminPath}`;
  const warning = "NOT SAVED: the database was unreachable, so this is not in the admin panel. Keep this email.";
  try {
    await t.sendMail({
      from: `"${site.name} website" <${process.env.SMTP_USER}>`,
      to: process.env.NOTIFY_TO || site.email,
      replyTo,
      subject: unsaved ? `[Not saved] ${subject}` : subject,
      text: `${unsaved ? `${warning}\n\n` : ""}${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nOpen admin: ${link}`,
      html: `${unsaved ? `<p style="font-family:sans-serif;color:#b91c1c"><b>${warning}</b></p>` : ""}<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
        .map(
          ([k, v]) =>
            `<tr><td style="color:#666;vertical-align:top">${escape(k)}</td><td style="white-space:pre-line">${escape(v)}</td></tr>`,
        )
        .join("")}</table><p style="font-family:sans-serif"><a href="${link}">Open admin panel</a></p>`,
    });
    return true;
  } catch (e) {
    console.error("[notify] failed to send email:", e);
    return false;
  }
}
