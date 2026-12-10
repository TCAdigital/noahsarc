import { Heart } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { MANAGE_MONTHLY_URL } from "@/lib/donations";

export const metadata: Metadata = {
  title: "Thank You | Noah’s Arc Organization",
  robots: { index: false, follow: false },
};

/**
 * Where Stripe's hosted donation pages send donors after a gift. The receipt
 * wording is ThinSpace Africa's; update it here when TSA sends its final text.
 */
export default function ThankYou() {
  return (
    <main className="bg-stone-50 text-stone-900 min-h-[70vh] flex items-center px-6 py-24">
      <div className="container mx-auto max-w-2xl text-center">
        <div className="w-16 h-16 mx-auto mb-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
          <Heart size={30} />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          Thank You for Your Gift
        </h1>
        <p className="text-lg text-stone-600 mb-4">
          Your generosity helps children learn, families flourish, and
          communities in Kyenjojo thrive.
        </p>
        <p className="text-stone-500 mb-6">
          Your gift was received by ThinSpace Africa, our U.S. strategic
          partner, which supports the work of Noah’s Arc. A receipt is on its
          way to your email.
        </p>
        <p className="text-sm text-stone-500 mb-10">
          Gave monthly? To change or cancel your monthly gift at any time,{" "}
          {MANAGE_MONTHLY_URL ? (
            <a
              href={MANAGE_MONTHLY_URL}
              className="font-bold text-emerald-700 underline underline-offset-4 hover:text-emerald-900"
            >
              manage it here
            </a>
          ) : (
            <Link
              href="/contact"
              className="font-bold text-emerald-700 underline underline-offset-4 hover:text-emerald-900"
            >
              contact us
            </Link>
          )}
          .
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3 bg-emerald-700 text-white px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-emerald-800 transition"
          >
            Back to the Home Page
          </Link>
          <Link
            href="/what-we-do"
            className="inline-flex items-center gap-3 border-2 border-emerald-700 text-emerald-800 px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-emerald-700 hover:text-white transition"
          >
            See Our Work
          </Link>
        </div>
      </div>
    </main>
  );
}
