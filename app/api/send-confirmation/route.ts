import { NextResponse } from "next/server";
import { sendConfirmationEmail } from "@/lib/resend";
import { getStripe } from "@/lib/stripe";

export async function POST(req: Request) {
  try {
    const { sessionId } = await req.json();

    if (!sessionId) {
      return NextResponse.json(
        { error: "Session ID is required" },
        { status: 400 }
      );
    }

    const stripe = getStripe();
    if (!stripe) {
      return NextResponse.json(
        { error: "Stripe is not configured" },
        { status: 500 }
      );
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return NextResponse.json(
        { error: "Payment not completed" },
        { status: 400 }
      );
    }

    const email =
      session.customer_email || session.customer_details?.email;
    const name = session.customer_details?.name || "there";

    if (email) {
      await sendConfirmationEmail({ email, name });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Send confirmation error:", error);
    return NextResponse.json(
      { error: "Failed to send confirmation email" },
      { status: 500 }
    );
  }
}
