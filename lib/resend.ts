import { Resend } from "resend";

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

interface SendConfirmationEmailParams {
  email: string;
  name: string;
}

export async function sendConfirmationEmail({
  email,
  name,
}: SendConfirmationEmailParams) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY not configured — skipping email send");
    return;
  }

  const resend = getResend();
  if (!resend) return;

  const calendlyLink =
    process.env.CALENDLY_LINK ||
    "https://calendly.com/your-username/consultation";

  await resend.emails.send({
    from: `Mariya at Birthcode Wellness <${process.env.FROM_EMAIL || "onboarding@resend.dev"}>`,
    to: email,
    subject: "Your consultation is confirmed",
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #1B3A5C; padding: 40px 20px;">
        <p style="font-size: 22px; font-weight: 600; margin-bottom: 8px;">
          Hello ${name},
        </p>
        <p style="font-size: 16px; line-height: 1.7; color: #5B7A8A; margin-bottom: 24px;">
          Thank you for booking with Birthcode Wellness. Your $75 payment went
          through, and I am looking forward to working with you.
        </p>
        <p style="font-size: 16px; line-height: 1.7; color: #5B7A8A; margin-bottom: 24px;">
          Before our call, I will prepare your Birthcode health diagram from
          your birth data. I do this for every client.
        </p>
        <p style="font-size: 18px; font-weight: 600; color: #1B3A5C; margin-bottom: 12px;">
          Next step: schedule your call
        </p>
        <p style="font-size: 16px; line-height: 1.7; color: #5B7A8A; margin-bottom: 32px;">
          Use the link below to pick a time. The session is 60 minutes. Choose a
          time when you can talk without interruption.
        </p>
        <div style="text-align: center; margin-bottom: 40px;">
          <a href="${calendlyLink}"
             style="background: #2A9D8F; color: white; padding: 14px 32px;
                    border-radius: 4px; text-decoration: none; font-family: Arial, sans-serif;
                    font-size: 16px; font-weight: 600; display: inline-block;">
            Schedule Your Consultation
          </a>
        </div>
        <p style="font-size: 14px; line-height: 1.7; color: #8AA5B0; margin-bottom: 8px;">
          Questions before the call? Reply to this email.
        </p>
        <p style="font-size: 16px; line-height: 1.7; color: #5B7A8A; margin-top: 32px;">
          Mariya<br/>
          <span style="font-size: 13px; color: #8AA5B0;">Birthcode Wellness · RN · TCM Practitioner · Birthcode Analyst</span>
        </p>
      </div>
    `,
  });
}

interface SendContactEmailParams {
  name: string;
  email: string;
  message: string;
}

export async function sendContactEmail({
  name,
  email,
  message,
}: SendContactEmailParams) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY not configured — skipping contact email");
    return;
  }

  const resend = getResend();
  if (!resend) return;

  const toEmail = process.env.CONTACT_EMAIL || process.env.FROM_EMAIL;

  await resend.emails.send({
    from: `Birthcode Wellness <${process.env.FROM_EMAIL || "onboarding@resend.dev"}>`,
    to: toEmail || "onboarding@resend.dev",
    replyTo: email,
    subject: `Contact form: ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 20px;">
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${message}</p>
      </div>
    `,
  });
}
