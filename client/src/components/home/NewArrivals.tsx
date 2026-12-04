import Link from "next/link";
import Container from "@/components/common/Container";

import { demoProducts } from "@/data/Products";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "../cart/ProductCard";

export default function NewArrivals() {
  const newProducts = demoProducts
    .filter((product) => product.badge === "New")
    .slice(0, 8);

  return (
    <section className="new_arrivals section_spacing">
      <Container>
        {/* Section Header */}
        <div className="section_header">
          <div className="section_title-group">
            <span className="text_overline">JUST ARRIVED</span>

            <h2 className="heading_lg">New Arrivals</h2>

            <p className="text_description">
              Discover our latest collection and find something special for your
              wardrobe.
            </p>
          </div>

          <Link href="/shop?sort=newest" className="btn btn_outline">
            View All
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Products */}
        {newProducts.length > 0 ? (
          <div className="product_grid">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty_state">
            <h3 className="heading_sm">No New Arrivals Yet</h3>

            <p className="text_description">
              New products will appear here soon.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
