import { Response } from "express";
import { AuthRequest } from "../middleware/auth.js";
import { sendEmail, sendBatchEmails, EmailOptions } from "../services/email.service.js";
import { getContactsFromSheet } from "../services/sheets.service.js";

export async function handleSendEmail(req: AuthRequest, res: Response) {
  try {
    const { from, to, subject, html, attachments } = req.body;
    if (!from || !to || !subject || !html) {
      return res.status(400).json({ error: "Missing required fields: from, to, subject, html" });
    }
    const result = await sendEmail({ from, to, subject, html, attachments });
    res.json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function handleBatchSend(req: AuthRequest, res: Response) {
  try {
    const { from, subject, htmlTemplate, range, delayMs } = req.body;
    if (!from || !subject || !htmlTemplate) {
      return res.status(400).json({ error: "Missing required fields: from, subject, htmlTemplate" });
    }

    const contacts = await getContactsFromSheet(range || "Sheet1!A:Z");
    if (contacts.length === 0) {
      return res.status(400).json({ error: "No valid contacts found in sheet" });
    }

    const emails: EmailOptions[] = contacts.map((c) => ({
      from,
      to: c.Email,
      subject: subject.replace("{{Name}}", c.Name).replace("{{Company}}", c.Company || ""),
      html: htmlTemplate
        .replace(/\{\{Name\}\}/g, c.Name)
        .replace(/\{\{Company\}\}/g, c.Company || "")
        .replace(/\{\{Role\}\}/g, c.Role || ""),
    }));

    const result = await sendBatchEmails(emails, delayMs);
    res.json({ success: true, total: contacts.length, ...result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
}

export async function handleGetContacts(req: AuthRequest, res: Response) {
  try {
    const range = (req.query.range as string) || "Sheet1!A:Z";
    const contacts = await getContactsFromSheet(range);
    res.json(contacts);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
