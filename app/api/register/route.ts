
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { getSheetsClient } from "@/lib/googleSheets";

function isNonEmpty(s: unknown): s is string {
  return typeof s === "string" && s.trim().length > 0;
}

function normalizeIg(ig?: string) {
  if (!ig) return "";
  const s = ig.trim();
  if (!s) return "";
  return s.replace(/^@+/, "");
}

function isValidMcMasterEmail(email: string) {
  return /^[^@\s]+@mcmaster\.ca$/i.test(email.trim());
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json({ error: "Invalid content type" }, { status: 415 });
    }

    const body = await req.json();
    const { first, last, email, ig, hp } = body || {};

    // Honeypot
    if (isNonEmpty(hp)) {
      return NextResponse.json({ ok: true });
    }

    if (!isNonEmpty(first) || !isNonEmpty(last) || !isNonEmpty(email)) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    if (!isValidMcMasterEmail(email)) {
      return NextResponse.json({ error: "Please use your @mcmaster.ca email" }, { status: 400 });
    }

    const sheets = getSheetsClient();
    const sheetId = process.env.SHEETS_SHEET_ID;
    if (!sheetId) throw new Error("SHEETS_SHEET_ID missing");

    const timestamp = new Date().toISOString();
    const igNorm = normalizeIg(ig);
    const instaUrl = igNorm ? `https://www.instagram.com/${igNorm}/` : "";

    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: "A:E", // or 'Sheet1!A:E'
      valueInputOption: "USER_ENTERED",
      insertDataOption: "INSERT_ROWS",
      requestBody: {
        values: [[timestamp, first.trim(), last.trim(), email.trim().toLowerCase(), instaUrl]]
      }
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("/api/register error", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
