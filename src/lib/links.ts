/**
 * Where the giving buttons around the site point.
 *
 * Every one leads to the /donate page, which holds the Stripe-hosted giving
 * links supplied by ThinSpace Africa (see `lib/donations.ts`). Sponsorship
 * buttons jump straight to the monthly section.
 */

/** General giving. */
export const DONATE_URL = "/donate";

/** Child sponsorship. */
export const SPONSOR_URL = "/donate#monthly";

/** Girls' dormitory construction (the one-time link lets donors pick it). */
export const DORMITORY_DONATE_URL = "/donate";

/** The Noah's Arc Education Fund (the one-time link lets donors pick it). */
export const EDUCATION_FUND_DONATE_URL = "/donate";
