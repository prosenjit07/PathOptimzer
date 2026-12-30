import { google } from "googleapis";

export interface ContactData {
  Name: string;
  Email: string;
  Company?: string;
  Role?: string;
}

function getAuth() {
  return new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });
}

export async function getContactsFromSheet(range = "Sheet1!A:Z"): Promise<ContactData[]> {
  const auth = getAuth();
  const sheets = google.sheets({ version: "v4", auth });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range,
  });

  const rows = response.data.values;
  if (!rows || rows.length < 2) return [];

  const headers = rows[0] as string[];
  const nameIdx = headers.findIndex((h) => /name/i.test(h));
  const emailIdx = headers.findIndex((h) => /email/i.test(h));
  const companyIdx = headers.findIndex((h) => /company/i.test(h));
  const roleIdx = headers.findIndex((h) => /role|position|title/i.test(h));

  if (nameIdx === -1 || emailIdx === -1) {
    throw new Error("Sheet must have Name and Email columns");
  }

  return rows.slice(1)
    .filter((row) => row[emailIdx] && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row[emailIdx]))
    .map((row) => ({
      Name: row[nameIdx] || "",
      Email: row[emailIdx],
      Company: companyIdx >= 0 ? row[companyIdx] : undefined,
      Role: roleIdx >= 0 ? row[roleIdx] : undefined,
    }));
}
