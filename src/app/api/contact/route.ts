import { NextResponse } from "next/server";
import { Resend } from "resend";
import { profile } from "@/data/profile";

export async function POST(request: Request) {
  let body: { name?: string; email?: string; message?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();
  const message = body.message?.trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error(
      "RESEND_API_KEY is not configured. Set it in your environment to enable the contact form."
    );
    return NextResponse.json(
      { error: "The contact form isn't configured yet. Please email directly for now." },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const toAddress = process.env.CONTACT_TO_EMAIL ?? profile.social.email;
    const fromAddress = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

    await resend.emails.send({
      from: fromAddress,
      to: toAddress,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      { error: "Something went wrong sending your message. Please try again." },
      { status: 500 }
    );
  }
}
