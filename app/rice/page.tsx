import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Wholesale Basmati Rice Varieties in Lahore, Pakistan",
  description: "Explore Food Link's wholesale rice selection in Akbari Mandi, Lahore: 1121 Kainat Double Steam, Super Kernal, Super Kernal Polish, Super Basmati and Adhwar. Enquire for current rates.",
  alternates: { canonical: "/rice" },
  openGraph: {
    title: "Wholesale Rice Varieties | Food Link Lahore",
    description: "Basmati rice varieties and wholesale enquiries from Akbari Mandi, Lahore.",
    url: "https://www.foodlink.store/rice",
    type: "website",
  },
};

const varieties = [
  ["1121-kainat-double-steam-basmati", "1121 Kainat Double Steam Basmati", "Enquire about current lot details, packing and wholesale rate."],
  ["super-kernal", "Super Kernal Basmati", "A familiar basmati option for homes, restaurants and retailers."],
  ["super-kernal-polish", "Super Kernal Polish", "Ask about current finish, grade, packing and wholesale availability."],
  ["super-basmati", "Super Basmati", "Request current pricing for household and commercial quantities."],
  ["adhwar-rice", "Adhwar Rice", "Contact Food Link to discuss current stock and specifications."],
];

export default function RiceHubPage() {
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Food Link wholesale rice varieties",
    url: "https://www.foodlink.store/rice",
    about: varieties.map(([, name]) => ({ "@type": "Thing", name })),
  };
  return (
    <main className="site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <section className="page-hero">
        <div className="page-hero-copy">
          <p className="eyebrow"><span /> Wholesale rice from Akbari Mandi</p>
          <h1>Wholesale Basmati Rice Supplier in Lahore</h1>
          <p>Explore Food Link's rice varieties for retailers, restaurants, caterers and households. We are based at H#1400, Gur Mandi, Akbari Mandi, near Delhi Gate, Lahore. Contact us for current market rates, packing and availability.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/923084844664?text=Please%20share%20your%20current%20wholesale%20rice%20rates." target="_blank" rel="noopener noreferrer">Get today's rice rates</a>
            <a className="button button-quiet" href="tel:03084844664">Call Food Link</a>
          </div>
        </div>
      </section>
      <section className="brand-showcase">
        <div className="section-heading mb-tight"><p className="eyebrow"><span /> Explore the selection</p><h2>Food Link rice varieties</h2></div>
        <div className="brand-category-list">
          {varieties.map(([slug, name, description]) => (
            <article className="feature-card" key={slug}>
              <h3>{name}</h3>
              <p>{description}</p>
              <Link href={`/rice/${slug}`}>View variety details →</Link>
            </article>
          ))}
        </div>
        <div className="mini-cta">
          <div><p className="eyebrow"><span /> Lahore wholesale enquiries</p><h3>Buying rice in bulk for your shop, restaurant or home?</h3></div>
          <a className="button button-primary" href="https://wa.me/923084844664" target="_blank" rel="noopener noreferrer">WhatsApp 0308-4844664</a>
        </div>
      </section>
    </main>
  );
}
