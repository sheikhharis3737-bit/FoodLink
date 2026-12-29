import type { Metadata } from "next";
import Link from "next/link";

const varieties = [
  { slug: "1121-kainat-double-steam-basmati", name: "1121 Kainat Double Steam Basmati", short: "1121 Kainat Double Steam", description: "A premium long-grain basmati rice option for buyers looking for the characteristic appearance and aroma associated with 1121 Kainat rice. Contact Food Link for current grade, packing, availability and wholesale quotation.", use: "Suitable for buyers sourcing basmati rice for household cooking, restaurants, caterers and retail resale." },
  { slug: "super-kernal", name: "Super Kernal Basmati Rice", short: "Super Kernal", description: "Super Kernal is a well-known basmati rice variety sought by households and food businesses. Food Link helps Lahore buyers enquire about wholesale quantities and current market pricing.", use: "A versatile basmati option for everyday meals, restaurants and bulk grocery purchasing." },
  { slug: "super-kernal-polish", name: "Super Kernal Polish Rice", short: "Super Kernal Polish", description: "Super Kernal Polish is offered as a distinct option for customers comparing basmati rice varieties and finish. Ask Food Link about the current lot, polish level, packing and wholesale rate before ordering.", use: "For retailers, restaurants and families comparing polished basmati rice options." },
  { slug: "super-basmati", name: "Super Basmati Rice", short: "Super Basmati", description: "Super Basmati is a familiar basmati choice for buyers seeking fragrant rice for home and commercial kitchens. Contact Food Link to confirm current availability and wholesale pricing.", use: "For household kitchens, restaurants, caterers and grocery retailers." },
  { slug: "adhwar-rice", name: "Adhwar Rice", short: "Adhwar", description: "Adhwar is included in Food Link's rice selection for wholesale enquiries. Specifications and suitability can vary by lot, so contact the team for current details and a quotation.", use: "For wholesale buyers who want to discuss a specific rice requirement and available lot." },
];

const siteUrl = "https://www.foodlink.store";

export async function generateStaticParams() {
  return varieties.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = varieties.find((entry) => entry.slug === slug);
  if (!item) return {};
  return {
    title: `${item.short} Rice Wholesale Lahore`,
    description: `Enquire about ${item.name} wholesale rates in Lahore. Contact Food Link, Akbari Mandi, for bulk supply details and current availability.`,
    alternates: { canonical: `/rice/${item.slug}` },
    openGraph: {
      title: `${item.name} Wholesale | Food Link Lahore`,
      description: `Wholesale enquiries for ${item.name} in Lahore, Pakistan.`,
      url: `${siteUrl}/rice/${item.slug}`,
      type: "website",
    },
  };
}

export default async function RiceVarietyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = varieties.find((entry) => entry.slug === slug);
  if (!item) return <main className="site-shell"><section className="page-hero"><div className="page-hero-copy"><h1>Rice variety not found</h1><Link href="/rice">Browse rice varieties</Link></div></section></main>;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: item.name,
    description: item.description,
    url: `${siteUrl}/rice/${item.slug}`,
    about: { "@type": "Product", name: item.name, category: "Basmati and wholesale rice" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Rice varieties", item: `${siteUrl}/rice` },
        { "@type": "ListItem", position: 3, name: item.name, item: `${siteUrl}/rice/${item.slug}` },
      ],
    },
  };

  return (
    <main className="site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="page-hero">
        <div className="page-hero-copy">
          <p className="eyebrow"><span /> Food Link rice selection</p>
          <h1>{item.name} Wholesale Supplier in Lahore</h1>
          <p>{item.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/923084844664?text=I%20want%20a%20wholesale%20quotation%20for%20{encodeURIComponent(item.name)}" target="_blank" rel="noopener noreferrer">Get wholesale quotation</a>
            <a className="button button-quiet" href="tel:03084844664">Call 0308-4844664</a>
          </div>
        </div>
      </section>
      <section className="brand-showcase">
        <div className="section-heading mb-tight">
          <p className="eyebrow"><span /> About this variety</p>
          <h2>{item.short} rice for wholesale buyers</h2>
        </div>
        <div className="feature-grid">
          <article className="feature-card"><h3>Who can enquire?</h3><p>{item.use}</p></article>
          <article className="feature-card"><h3>Wholesale details</h3><p>Ask us to confirm the current lot, rice grade, packing size, quantity, availability and market rate before placing an order.</p></article>
          <article className="feature-card"><h3>Food Link, Akbari Mandi</h3><p>Visit or contact our family wholesale grocery business at H#1400, Gur Mandi, Akbari Mandi, near Delhi Gate, Lahore.</p></article>
        </div>
        <section className="process" aria-labelledby="rice-order-checklist">
          <div>
            <span className="process-icon">01</span>
            <strong id="rice-order-checklist">Confirm the rice variety</strong>
            <p>Share the exact variety name so the team can quote the right product.</p>
          </div>
          <div>
            <span className="process-icon">02</span>
            <strong>Discuss the lot and packing</strong>
            <p>Ask about the current grade, polish where relevant, available pack size and quantity.</p>
          </div>
          <div>
            <span className="process-icon">03</span>
            <strong>Confirm rate and delivery</strong>
            <p>Request the latest wholesale rate and confirm delivery arrangements for your location before ordering.</p>
          </div>
        </section>
        <div className="mini-cta">
          <div><p className="eyebrow"><span /> Need bulk supply?</p><h3>Request today's wholesale rate for {item.short}.</h3></div>
          <a className="button button-primary" href={`https://wa.me/923084844664?text=${encodeURIComponent(`Please share today's wholesale rate and availability for ${item.name}.`)}`} target="_blank" rel="noopener noreferrer">WhatsApp Food Link</a>
        </div>
        <p className="form-footnote">Prices and availability can change. Please confirm current specifications and rates directly with Food Link.</p>
        <p><Link href="/rice">← View all Food Link rice varieties</Link></p>
      </section>
    </main>
  );
}
