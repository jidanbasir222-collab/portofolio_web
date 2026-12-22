import { Resend } from "resend";

interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  projectType: string;
  message: string;
}

export async function sendContactNotificationEmail(payload: ContactEmailPayload): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_NOTIFY_EMAIL?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || !recipient) {
    return { sent: false, reason: "Email provider not configured" };
  }

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: fromEmail,
      to: [recipient],
      replyTo: payload.email,
      subject: `[Portfolio] ${payload.subject} — ${payload.name}`,
      text: [
        `New contact message from your portfolio`,
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Project Type: ${payload.projectType}`,
        `Subject: ${payload.subject}`,
        ``,
        `Message:`,
        payload.message,
      ].join("\n"),
    });
    return { sent: true };
  } catch (err) {
    console.error("Failed to send email via Resend:", err);
    return { sent: false, reason: "Provider delivery failed" };
  }
}
