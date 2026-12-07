import { Resend } from "resend";

const DEFAULT_RECIPIENT_EMAIL = "snehask0905@gmail.com";
const DEFAULT_FROM_EMAIL = "Portfolio Contact <onboarding@resend.dev>";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHAR_REGEX = /[\r\n\0]/;
const MIN_FILL_MS = 1200;

export interface ContactSubmissionInput {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
}

export interface ValidatedContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export class ContactServiceError extends Error {
  status: number;
  userMessage: string;
  fieldErrors?: Record<string, string>;

  constructor(
    status: number,
    message: string,
    userMessage?: string,
    fieldErrors?: Record<string, string>
  ) {
    super(message);
    this.name = "ContactServiceError";
    this.status = status;
    this.userMessage = userMessage || message;
    this.fieldErrors = fieldErrors;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeSingleLine(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

export function isContactEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

export function validateContactSubmission(
  raw: ContactSubmissionInput
): ValidatedContactPayload {
  // Honeypot spam check: real visitors leave this hidden field blank
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    throw new ContactServiceError(
      400,
      "Honeypot field triggered.",
      "Unable to process your submission. Please try again."
    );
  }

  // Basic automated-bot speed check (reject instant programmatic submits)
  if (typeof raw.startedAt === "number" && Number.isFinite(raw.startedAt)) {
    const elapsedMs = Date.now() - raw.startedAt;
    if (elapsedMs >= 0 && elapsedMs < MIN_FILL_MS) {
      throw new ContactServiceError(
        400,
        "Submission occurred too quickly.",
        "Please take a moment to review your message before sending."
      );
    }
  }

  const fieldErrors: Record<string, string> = {};

  const rawName = typeof raw.name === "string" ? sanitizeSingleLine(raw.name) : "";
  const rawEmail = typeof raw.email === "string" ? raw.email.trim() : "";
  const rawSubject =
    typeof raw.subject === "string" ? sanitizeSingleLine(raw.subject) : "";
  const rawMessage = typeof raw.message === "string" ? raw.message.trim() : "";

  if (!rawName) {
    fieldErrors.name = "Please share your name.";
  } else if (rawName.length < 2) {
    fieldErrors.name = "Name should be at least 2 characters.";
  } else if (rawName.length > 100) {
    fieldErrors.name = "Name must be 100 characters or fewer.";
  }

  if (!rawEmail) {
    fieldErrors.email = "Please enter your email address.";
  } else if (
    rawEmail.length > 254 ||
    CONTROL_CHAR_REGEX.test(rawEmail) ||
    !EMAIL_REGEX.test(rawEmail)
  ) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (rawSubject.length > 160) {
    fieldErrors.subject = "Subject must be 160 characters or fewer.";
  }

  if (!rawMessage) {
    fieldErrors.message = "Please write a short message.";
  } else if (rawMessage.length < 10) {
    fieldErrors.message =
      "Please include at least 10 characters so I have context.";
  } else if (rawMessage.length > 3000) {
    fieldErrors.message = "Message must be 3000 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    throw new ContactServiceError(
      400,
      "Contact form validation failed.",
      "Please fix the highlighted fields and try again.",
      fieldErrors
    );
  }

  return {
    name: rawName,
    email: rawEmail,
    subject: rawSubject || `Portfolio enquiry from ${rawName}`,
    message: rawMessage,
  };
}

export async function sendContactEmail(
  payload: ValidatedContactPayload
): Promise<{ id: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new ContactServiceError(
      503,
      "RESEND_API_KEY is missing.",
      "Direct email delivery is not configured on the server yet. Please email snehask0905@gmail.com directly."
    );
  }

  const recipientEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  const resend = new Resend(apiKey);

  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessageHtml = escapeHtml(payload.message).replace(/\r?\n/g, "<br />");

  const textBody = [
    "New message from your portfolio contact form",
    "--------------------------------------------",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Subject: ${payload.subject}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1f142b; line-height: 1.6; max-width: 600px;">
      <h2 style="margin: 0 0 16px; color: #3a1f56;">New Portfolio Contact Message</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
        <tr>
          <td style="padding: 6px 0; font-weight: 600; width: 90px; color: #5b4372;">Name:</td>
          <td style="padding: 6px 0;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; font-weight: 600; color: #5b4372;">Email:</td>
          <td style="padding: 6px 0;">${safeEmail}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; font-weight: 600; color: #5b4372;">Subject:</td>
          <td style="padding: 6px 0;">${safeSubject}</td>
        </tr>
      </table>
      <div style="padding: 14px 16px; border-radius: 10px; background: #f7f2fc; border: 1px solid #e4d4f2;">
        <p style="margin: 0 0 8px; font-weight: 600; color: #5b4372;">Message:</p>
        <p style="margin: 0;">${safeMessageHtml}</p>
      </div>
    </div>
  `.trim();

  const { data, error } = await resend.emails.send({
    from: fromEmail,
    to: [recipientEmail],
    replyTo: payload.email,
    subject: `[Portfolio] ${payload.subject}`,
    text: textBody,
    html: htmlBody,
  });

  if (error || !data?.id) {
    throw new ContactServiceError(
      502,
      error?.message || "Email provider did not confirm delivery.",
      "Your message could not be delivered right now. Please try again shortly or email snehask0905@gmail.com directly."
    );
  }

  return { id: data.id };
}
