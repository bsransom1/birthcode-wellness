import { NextResponse } from "next/server";
import Stripe from "stripe";
import { sendConfirmationEmail } from "@/lib/resend";
import { getStripe } from "@/lib/stripe";

export async function POST(req: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Stripe is not configured" }, { status: 500 });
  }

  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch {
    return NextResponse.json({ error: "Webhook error" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const customerEmail = session.customer_email || session.customer_details?.email;
    const customerName = session.customer_details?.name || "there";

    if (customerEmail) {
      try {
        await sendConfirmationEmail({ email: customerEmail, name: customerName });
      } catch (err) {
        console.error("Failed to send confirmation email via webhook:", err);
      }
    }
  }

  return NextResponse.json({ received: true });
}
