import type { PublicSettings } from "@/lib/data/settings";
import { BRAND, POLICIES, type PolicySlug } from "./site";

/**
 * Policy text. DRAFTS for the business owner to approve: they describe how
 * the site works today (order requests, WhatsApp confirmation, pay on
 * delivery) and read business details from the `settings` table, so nothing
 * here is a placeholder. Have them reviewed before relying on them legally.
 */

export const POLICIES_UPDATED = "30 December 2026";

/** A section: paragraphs, then an optional list, then paragraphs after it. */
export type PolicySection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: string[];
};

function contactLine(s: PublicSettings): string {
  const parts = [
    s.whatsappNumber && `WhatsApp +${s.whatsappNumber}`,
    s.contact.phone && `phone ${s.contact.phone}`,
    s.contact.email && `email ${s.contact.email}`,
  ].filter(Boolean);
  return parts.length
    ? `You can reach us on ${parts.join(", ")}.`
    : "You can reach us through the contact page.";
}

function business(s: PublicSettings): string {
  return s.legalName ? `${BRAND.name} (${s.legalName})` : BRAND.name;
}

export function policySections(slug: PolicySlug, s: PublicSettings): PolicySection[] {
  const who = business(s);
  switch (slug) {
    case "shipping":
      return [
        {
          heading: "Where we deliver",
          paragraphs: [
            s.delivery.areas
              ? `We currently deliver to ${s.delivery.areas}.`
              : "We deliver to the pincodes shown as serviceable when you check your pincode on a product page.",
            "If your pincode isn't on our list you can still send an order request. We'll tell you on WhatsApp whether we can deliver.",
          ],
        },
        {
          heading: "Delivery time",
          paragraphs: [
            s.delivery.timeline ??
              "We confirm the delivery date with you on WhatsApp before dispatch. You can choose a preferred time slot when you order: early morning, daytime or evening.",
          ],
        },
        {
          heading: "Delivery charges",
          paragraphs: [
            s.delivery.charges ??
              "Any delivery charge is told to you on WhatsApp before we confirm your order. Nothing is added without your confirmation.",
          ],
        },
        {
          heading: "Receiving your order",
          paragraphs: [
            "Please check the package when it arrives. If anything is damaged, leaking or not what you ordered, tell us as described in our refund and cancellation policy.",
          ],
        },
      ];

    case "refunds":
      return [
        {
          heading: "Changing or cancelling an order",
          paragraphs: [
            "You can change or cancel an order at no cost any time before it is dispatched. Reply to our WhatsApp confirmation or contact us.",
            "Because you pay on delivery, there is nothing to refund for an order cancelled before dispatch.",
          ],
        },
        {
          heading: "Problems with a delivered order",
          paragraphs: [
            "Our products are food, so we can't take back opened products for change of mind. We will replace the product or refund you if:",
          ],
          bullets: [
            "it arrives damaged or leaking,",
            "you received the wrong product or quantity, or",
            "there is a problem with its quality.",
          ],
        },
        {
          heading: "How to report a problem",
          paragraphs: [
            "Tell us within 48 hours of delivery, with your order reference (for example KS-10428) and a photo of the product and its label. We'll reply within one working day.",
            "Approved refunds are paid by UPI or bank transfer within 7 working days of approval.",
            contactLine(s),
          ],
        },
      ];

    case "privacy":
      return [
        {
          heading: "Who we are",
          paragraphs: [
            `This website is run by ${who}. This policy explains what personal data we collect when you order, why, and your rights under the Digital Personal Data Protection Act, 2023.`,
          ],
        },
        {
          heading: "What we collect",
          paragraphs: ["When you send an order request we collect:"],
          bullets: [
            "your name, mobile number and whether it is on WhatsApp,",
            "your email address, if you give one,",
            "your delivery address, pincode, preferred time slot and any note you add,",
            "the products you order.",
          ],
          after: [
            "We also keep a scrambled (hashed) form of your internet address to stop spam orders. We do not use advertising trackers.",
          ],
        },
        {
          heading: "Why we use it",
          paragraphs: ["We use your data only:"],
          bullets: [
            "to confirm, deliver and support your order,",
            "to contact you about that order on WhatsApp, by phone or by email,",
            "to keep records the law requires, such as for accounts and tax.",
          ],
          after: [
            "We use your data with your consent, which you give when you send an order request. We do not sell your data or use it for marketing without asking you first.",
          ],
        },
        {
          heading: "Who we share it with",
          paragraphs: [
            "Only with the services that run this website and deliver your order: our website host (Vercel), our database (Supabase, stored in India), our email service (Resend), and, when needed, the person or company that delivers your order.",
          ],
        },
        {
          heading: "How long we keep it",
          paragraphs: [
            "We keep order details for as long as we need them to deliver and support your order, and afterwards only as long as the law requires us to keep records.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "You can ask us to show, correct or delete your personal data, or withdraw your consent. Withdrawing consent doesn't affect orders already delivered. We'll respond within 30 days.",
            `To use these rights or to raise a complaint, contact us. ${contactLine(s)} If you're not satisfied with our response, you may complain to the Data Protection Board of India.`,
          ],
        },
        {
          heading: "Cookies and storage on your device",
          paragraphs: [
            "Your cart is saved in your own browser so it's still there when you come back. We don't use cookies for advertising or tracking.",
          ],
        },
      ];

    case "terms":
      return [
        {
          heading: "About these terms",
          paragraphs: [
            `These terms apply when you use this website or send an order request to ${who}.`,
          ],
        },
        {
          heading: "Order requests",
          paragraphs: [
            "Sending an order request does not complete a purchase. Your order is accepted only when we confirm it with you on WhatsApp or by phone, including the price, delivery date and any delivery charge.",
            "We may decline or cancel an order, for example if a product is unavailable or we can't deliver to your address. If so, we'll tell you.",
          ],
        },
        {
          heading: "Prices and payment",
          paragraphs: [
            "Prices on the website include all taxes. If a price changes before we confirm your order, we'll tell you and use the confirmed price.",
            "You pay on delivery, by UPI or cash. We never ask for card details or passwords.",
          ],
        },
        {
          heading: "Products",
          paragraphs: [
            "Photos show our products as closely as we can; the product you receive may look slightly different. Please read the label for ingredients and storage.",
          ],
        },
        {
          heading: "Using this website",
          paragraphs: [
            "Please give accurate details when you order and don't misuse the website, for example by sending false orders.",
            "The Kisna name, logo, photos and text on this website belong to us. Please don't copy them without permission.",
          ],
        },
        {
          heading: "Changes and law",
          paragraphs: [
            `We may update these terms; the date below shows when they last changed. These terms are governed by the laws of India. ${contactLine(s)}`,
          ],
        },
      ];
  }
}

export function policyMeta(slug: PolicySlug) {
  return POLICIES[slug];
}
