import { ArrowRight, CalendarHeart, Handshake, Heart, Lock, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import {
  givingHref,
  MONTHLY_GIFTS,
  ONE_TIME_GIFT,
  SPONSORSHIP_GIFT,
} from "@/lib/donations";

export const metadata: Metadata = {
  title: "Donate | Noah’s Arc Organization",
  description:
    "Give to Noah’s Arc Organization once or monthly: child sponsorship, the girls’ dormitory, the Education Fund or the General Fund.",
};

/**
 * Giving buttons are plain links in the same tab: Stripe's page sends the
 * donor back to /thank-you afterwards, so there is no new tab to come back to.
 */
function GiveButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
}) {
  const styles =
    variant === "primary"
      ? "bg-amber-500 text-stone-900 hover:bg-amber-400 shadow-xl"
      : "border-2 border-emerald-700 text-emerald-800 hover:bg-emerald-700 hover:text-white";
  const className = `inline-flex w-full items-center justify-center gap-3 px-8 py-5 rounded-full font-bold uppercase text-xs tracking-widest transition ${styles}`;

  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export default function Donate() {
  return (
    <main className="bg-white text-stone-900 leading-relaxed min-h-screen">
      <section className="bg-stone-900 text-white py-20 px-6">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <span className="text-amber-500 font-bold uppercase text-xs tracking-[0.4em] mb-4 block">
              Give Hope
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Support Noah’s Arc
            </h1>
            <p className="text-lg text-stone-300 leading-relaxed">
              Your gift helps children learn, families flourish, and
              communities in Kyenjojo thrive.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="container mx-auto grid lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-2 space-y-10">
            {/* One-time */}
            <div className="rounded-[2rem] border border-stone-100 shadow-xl p-8 sm:p-10">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-6">
                <Heart size={26} />
              </div>
              <h2 className="text-3xl font-bold tracking-tight mb-3">
                Give Once
              </h2>
              <p className="text-stone-600 mb-8">{ONE_TIME_GIFT.description}</p>
              <div className="sm:max-w-sm">
                <GiveButton href={givingHref(ONE_TIME_GIFT)}>
                  {ONE_TIME_GIFT.label} <ArrowRight size={16} />
                </GiveButton>
              </div>
            </div>

            {/* Monthly */}
            <div
              id="monthly"
              className="scroll-mt-32 rounded-[2rem] border border-stone-100 shadow-xl p-8 sm:p-10"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6">
                <CalendarHeart size={26} />
              </div>
              <h2 className="text-3xl font-bold tracking-tight mb-3">
                Give Monthly
              </h2>
              <p className="text-stone-600 mb-8">
                Monthly gifts give students and families steady support they
                can count on.
              </p>

              <div className="bg-emerald-50 rounded-2xl p-6 sm:p-8 mb-8">
                <h3 className="text-xl font-bold text-emerald-900 mb-2">
                  {SPONSORSHIP_GIFT.label}{" "}
                  <span className="text-emerald-700 font-semibold">
                    · {SPONSORSHIP_GIFT.amount}
                  </span>
                </h3>
                <p className="text-stone-600 mb-6">
                  {SPONSORSHIP_GIFT.description}
                </p>
                <div className="sm:max-w-sm">
                  <GiveButton href={givingHref(SPONSORSHIP_GIFT)}>
                    {SPONSORSHIP_GIFT.label} <ArrowRight size={16} />
                  </GiveButton>
                </div>
              </div>

              <h3 className="text-xs uppercase font-black text-emerald-700 tracking-widest mb-4">
                Or choose a monthly gift to the General Fund
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {MONTHLY_GIFTS.map((gift) => (
                  <GiveButton
                    key={gift.id}
                    href={givingHref(gift)}
                    variant="outline"
                  >
                    {gift.label}
                  </GiveButton>
                ))}
              </div>
            </div>

            <p className="flex items-start gap-2 text-sm text-stone-500">
              <Lock size={16} className="mt-0.5 shrink-0" />
              You will complete your gift on Stripe’s secure payment page,
              which accepts card, Apple Pay and Google Pay, and then return to
              this site.
            </p>
          </div>

          <aside className="space-y-6">
            <div className="bg-emerald-900 text-white rounded-[2rem] p-8">
              <ShieldCheck className="text-amber-400 mb-5" size={28} />
              <h2 className="text-xl font-bold mb-3">Tax-deductible in the U.S.</h2>
              <p className="text-emerald-50 text-sm leading-relaxed">
                Online gifts are received by ThinSpace Africa, our U.S.
                strategic partner, which supports the work of Noah’s Arc. You
                will receive an email receipt for your records.
              </p>
            </div>
            <div className="bg-stone-50 border border-stone-100 rounded-[2rem] p-8">
              <Handshake className="text-emerald-700 mb-5" size={28} />
              <h2 className="text-xl font-bold mb-3">Other ways to give</h2>
              <p className="text-stone-600 text-sm leading-relaxed mb-4">
                You can also give directly to Noah’s Arc Organization. Contact
                us and we will share the current options and instructions.
              </p>
              <Link
                href="/contact"
                className="text-sm font-bold text-emerald-700 hover:text-emerald-900"
              >
                Contact the team →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
