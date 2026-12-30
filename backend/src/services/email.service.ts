import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export interface EmailOptions {
  from: string;
  to: string;
  subject: string;
  html: string;
  attachments?: Array<{ filename: string; content: string }>;
}

export async function sendEmail(options: EmailOptions) {
  const { data, error } = await resend.emails.send({
    from: options.from,
    to: options.to,
    subject: options.subject,
    html: options.html,
    attachments: options.attachments,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function sendBatchEmails(
  emails: EmailOptions[],
  delayMs = 100
): Promise<{ successful: number; failed: number; results: any[] }> {
  const results: any[] = [];
  let successful = 0;
  let failed = 0;

  for (const email of emails) {
    try {
      const data = await sendEmail(email);
      results.push({ success: true, email: email.to, data });
      successful++;
    } catch (error: any) {
      results.push({ success: false, email: email.to, error: error.message });
      failed++;
    }
    if (delayMs > 0) await new Promise((r) => setTimeout(r, delayMs));
  }

  return { successful, failed, results };
}
