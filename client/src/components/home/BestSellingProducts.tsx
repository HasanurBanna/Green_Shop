import Link from "next/link";
import Container from "@/components/common/Container";

import { demoProducts } from "@/data/Products";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "../cart/ProductCard";

export default function BestSellingProducts() {
  const bestSellingProducts = demoProducts.slice(0, 8);

  return (
    <section className="best_selling section_spacing">
      <Container>
        <div className="section_header">
          <div className="section_title-group">
            <span className="text_overline">CUSTOMER FAVORITES</span>

            <h2 className="heading_lg">Best Selling Products</h2>

            <p className="text_description">
              Explore the products our customers love the most. Find your next
              favorite style.
            </p>
          </div>

          <Link href="/shop" className="btn btn_outline">
            View All
            <ArrowRight size={17} />
          </Link>
        </div>

        {bestSellingProducts.length > 0 ? (
          <div className="product_grid">
            {bestSellingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty_state">
            <h3 className="heading_sm">No Best Sellers Yet</h3>

            <p className="text_description">
              Our best-selling products will appear here soon.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
