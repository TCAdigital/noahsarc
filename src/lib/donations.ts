/**
 * The giving buttons on /donate.
 *
 * Gifts are made on Stripe-hosted pages created by ThinSpace Africa (TSA),
 * Noah's Arc's U.S. strategic partner, in TSA's own Stripe account. The site
 * only links to them; after paying, Stripe sends the donor to /thank-you.
 *
 * TSA sends the link URLs. Until a URL is filled in, its button leads to the
 * contact page instead, so no button is ever dead.
 */

export type GivingLink = {
  id: string;
  /** Button text. */
  label: string;
  /** One line under the button. */
  description: string;
  /** The Stripe-hosted page from TSA, e.g. https://donate.stripe.com/... */
  url: string;
};

/** One link where the donor enters any amount and picks the fund. */
export const ONE_TIME_GIFT: GivingLink = {
  id: "one-time",
  label: "Give Any Amount",
  description:
    "Choose your amount and where your gift goes: the General Fund, the Girls’ Dormitory or the Education Fund.",
  url: "https://donate.stripe.com/4gM9ASbCK0l31o838I1Nu01",
};

/**
 * Child sponsorship. $35 is TSA's placeholder until Noah's Arc confirms the
 * amount; keep `amount` in step with what the Stripe link charges.
 */
export const SPONSORSHIP_GIFT: GivingLink & { amount: string } = {
  id: "sponsorship",
  label: "Sponsor a Child",
  amount: "$35 / month",
  description:
    "A monthly gift that supports one student’s education, health and daily care.",
  url: "https://donate.stripe.com/bJeeVccGO4Bj3wg9x61Nu02",
};

/**
 * Fixed monthly gifts to the General Fund. Stripe-hosted links cannot take a
 * donor-chosen monthly amount, so each amount is its own link.
 */
export const MONTHLY_GIFTS: GivingLink[] = [
  {
    id: "monthly-25",
    label: "$25 / month",
    description: "",
    url: "https://donate.stripe.com/8x2aEWbCK7NvfeYdNm1Nu03",
  },
  {
    id: "monthly-50",
    label: "$50 / month",
    description: "",
    url: "https://donate.stripe.com/bJefZg8qyebTd6QdNm1Nu04",
  },
  {
    id: "monthly-100",
    label: "$100 / month",
    description: "",
    url: "https://donate.stripe.com/28E8wOeOW5Fn0k4bFe1Nu05",
  },
];

/** Where a button points: the Stripe page once TSA sends it, else contact. */
export function givingHref(link: GivingLink): string {
  return link.url || "/contact";
}

/**
 * Where monthly donors change or cancel their gift: the Stripe customer portal
 * login link from TSA (https://billing.stripe.com/p/login/...) once it is
 * turned on. Empty means donors are asked to contact us instead.
 */
export const MANAGE_MONTHLY_URL =
  "https://billing.stripe.com/p/login/bJefZgayG1p72scfVu1Nu00";
