import SuccessContent from "@/components/SuccessContent";

export const metadata = {
  title: "Booking Confirmed",
  description: "Thank you for booking your wellness consultation with Birthcode Wellness.",
};

interface PageProps {
  searchParams: { session_id?: string };
}

export default function SuccessPage({ searchParams }: PageProps) {
  return <SuccessContent sessionId={searchParams.session_id} />;
}
