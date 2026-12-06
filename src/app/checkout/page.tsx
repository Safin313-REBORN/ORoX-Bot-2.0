import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/checkout/CheckoutFlow";

export const metadata: Metadata = {
  title: "Account & Shipping",
  description:
    "Sign in or create an ORoX account via Google, phone number, or email to continue to shipping.",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 pt-28 pb-16">
      <CheckoutFlow />
    </div>
  );
}
