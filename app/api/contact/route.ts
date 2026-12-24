import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { EMAIL_MAX, isEmail, MESSAGE_MAX, NAME_MAX } from "@/lib/contact";

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
// Room for the longest valid message with every character JSON-escaped.
const BODY_MAX = 64 * 1024;
const ipHits = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string) {
    const now = Date.now();
    // Drop finished windows, so the map holds only the last hour's visitors.
    for (const [key, { reset }] of ipHits) if (now > reset) ipHits.delete(key);
    const entry = ipHits.get(ip);
    if (!entry) {
        ipHits.set(ip, { count: 1, reset: now + RATE_LIMIT_WINDOW_MS });
        return false;
    }
    if (entry.count >= RATE_LIMIT_MAX) return true;
    entry.count += 1;
    return false;
}

/** The trimmed text of a field, or "" when the caller sent something other than text. */
function text(value: unknown) {
    return typeof value === "string" ? value.trim() : "";
}

export async function POST(req: NextRequest) {
    const ip =
        req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
        req.headers.get("x-real-ip") ??
        "unknown";

    if (rateLimited(ip)) {
        return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
    }

    // Browsers let any site post a plain form here, but ask before sending JSON across sites, and this route
    // never agrees. That keeps other pages from sending mail through their visitors.
    if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
        return NextResponse.json({ error: "Expected JSON." }, { status: 415 });
    }

    const raw = await req.text();
    if (raw.length > BODY_MAX) {
        return NextResponse.json({ error: "Submission too long." }, { status: 413 });
    }

    let body: Record<string, unknown> | null;
    try {
        body = JSON.parse(raw);
    } catch {
        return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    if (body?.website) {
        return NextResponse.json({ ok: true });
    }

    // The name goes into mail headers, so line breaks and other control characters become spaces.
    const name = text(body?.name).replace(/\p{Cc}+/gu, " ").trim();
    const email = text(body?.email);
    const message = text(body?.message);

    if (!name || !email || !message) {
        return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
    }

    if (name.length > NAME_MAX || email.length > EMAIL_MAX || message.length > MESSAGE_MAX) {
        return NextResponse.json({ error: "Submission too long." }, { status: 400 });
    }

    if (!isEmail(email)) {
        return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;
    if (!gmailUser || !gmailPass) {
        console.error("Contact form: GMAIL_USER / GMAIL_APP_PASSWORD not configured");
        return NextResponse.json({ error: "Mail service is not configured." }, { status: 500 });
    }

    // Where the notification lands. Defaults to the sending Gmail inbox.
    const toEmail = process.env.CONTACT_TO_EMAIL ?? gmailUser;

    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: { user: gmailUser, pass: gmailPass },
    });

    try {
        await transporter.sendMail({
            // Gmail requires the authenticated account as the sender; the visitor is set as reply-to.
            from: `"Portfolio Contact" <${gmailUser}>`,
            to: toEmail,
            // An object, not a string: a string is parsed as a list, so a crafted name could add recipients.
            replyTo: { name, address: email },
            subject: `Portfolio contact from ${name}`,
            text: `From: ${name} <${email}>\n\n${message}`,
        });

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("Contact route mail error:", err);
        return NextResponse.json({ error: "Failed to send. Please try again." }, { status: 502 });
    }
}
