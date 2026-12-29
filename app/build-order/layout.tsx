import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Build a Wholesale Grocery Order",
  description: "Prepare a wholesale rice and grocery order with Food Link, Lahore. Select products and quantities, then send your enquiry on WhatsApp.",
  alternates: { canonical: "/build-order" },
};

export default function BuildOrderLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <section className="site-shell" aria-label="How wholesale ordering works">
        <div className="page-hero-copy" style={{ padding: "20px 24px 0" }}>
          <h2>Request a wholesale grocery quotation</h2>
          <p>
            Choose the products and quantities you need, add your contact and
            delivery details, and send the order summary to Food Link on
            WhatsApp. The team can confirm current rates, stock, packing and
            delivery arrangements before your order is finalized.
          </p>
          <p>
            For a faster quotation, include your city, required quantity and
            preferred rice variety or grocery items.
          </p>
        </div>
      </section>
      {children}
    </>
  );
}
