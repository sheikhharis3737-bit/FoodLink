import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wholesale Grocery Products in Lahore",
  description: "Explore Food Link's wholesale grocery categories in Akbari Mandi, Lahore. Contact us for product details, bulk quantities and current rates.",
  alternates: { canonical: "/brands" },
};

export default function BrandsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <section className="site-shell" aria-label="Wholesale grocery information">
        <div className="page-hero-copy" style={{ padding: "20px 24px 0" }}>
          <h2>Wholesale groceries from Akbari Mandi, Lahore</h2>
          <p>
            Food Link serves buyers looking for rice, pulses, flour and everyday
            grocery essentials. Retailers, restaurants and households can browse
            the catalog and contact the team to confirm current product details,
            pack sizes, quantities and wholesale rates.
          </p>
          <p>
            The catalog is updated by the Food Link team. If a product or pack
            size is not shown, send your requirement by WhatsApp for a quotation.
          </p>
        </div>
      </section>
      {children}
    </>
  );
}
