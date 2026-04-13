import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export const STRIPE_PRICES = {
  starter_monthly: process.env.STRIPE_PRICE_STARTER_MONTHLY!,
  starter_yearly: process.env.STRIPE_PRICE_STARTER_YEARLY!,
  pro_monthly: process.env.STRIPE_PRICE_PRO_MONTHLY!,
  pro_yearly: process.env.STRIPE_PRICE_PRO_YEARLY!,
  elite_monthly: process.env.STRIPE_PRICE_ELITE_MONTHLY!,
  elite_yearly: process.env.STRIPE_PRICE_ELITE_YEARLY!,
} as const;

export type PlanId = "starter" | "pro" | "elite";
export type BillingPeriod = "monthly" | "yearly";

export function getPriceId(plan: PlanId, period: BillingPeriod): string {
  const key = `${plan}_${period}` as keyof typeof STRIPE_PRICES;
  return STRIPE_PRICES[key];
}
