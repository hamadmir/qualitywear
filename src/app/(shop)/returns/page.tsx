import type { Metadata } from "next";
import { getSettings } from "@/lib/shop-data";
import RichText, { extractFaq } from "@/components/shop/RichText";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Exchange & Returns Policy",
  description:
    "Quality Wear exchange policy: exchange any unworn item within 7 days of delivery. Return shipping is paid by the customer. Simple, by WhatsApp or our Contact page.",
  alternates: { canonical: "/returns" },
};

function policy(phone: string) {
  return `## Our exchange policy

We want you to love what you wear. If the size or style isn't right, you can **exchange** your item within **7 days of delivery**.

- Exchanges are accepted within **7 days** from the day your order is delivered.
- The item must be **unworn and unwashed**, with all original tags and packaging.
- You can exchange for a different size, colour or another product of equal value. If the new item costs more, you pay the difference.
- We offer exchanges, not cash refunds.

## Return shipping cost

The cost of sending the item back to us is **paid by the customer**. Once we receive and check the item, we ship your replacement.

## How to request an exchange

1. Message us on WhatsApp (${phone}) or through the [Contact page](/contact) within 7 days of delivery.
2. Share your **order number** and the item you want to exchange.
3. Send the item back to our store: Islamabad Chowk, opposite Sialkot Sweets, Circular Road, Sialkot.
4. After we receive and check it, we dispatch your new item.

You can also visit our store in Sialkot and exchange your item in person, every day from 11am to 11pm.

## Frequently asked questions

### How many days do I have to exchange an item?

You have 7 days from the day your order is delivered to request an exchange.

### Who pays for return shipping?

The customer pays the cost of sending the item back.

### Do you give refunds?

We offer exchanges for a different size, colour or product instead of cash refunds.`;
}

export default async function ReturnsPage() {
  const settings = await getSettings();
  const text = policy(settings.phone || "0334 9408902");
  const faq = extractFaq(text);
  const jsonLd = faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;

  return (
    <div className="px-3 sm:px-5">
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <PageHero
        eyebrow="Policy"
        title="Exchange &"
        accent="returns."
        subtitle="7-day exchanges on unworn items. Simple and quick."
        image={settings.hero_image_url}
      />
      <section className="mx-auto max-w-3xl py-16">
        <Reveal>
          <RichText text={text} />
        </Reveal>
      </section>
    </div>
  );
}
