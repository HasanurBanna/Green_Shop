"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/data/Products";

interface ProductCardProps {
  product: Product;
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(price);
};

export const ProductCard = ({ product }: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const badgeClass = {
    New: "badge_new",
    Sale: "badge_sale",
    Popular: "badge_muted",
  };

  return (
    <article className="product_card group">
      {/* Product Image */}
      <div className="product_card_media">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="product_card_image"
          />
        </Link>

        {/* Product Badge */}
        {product.badge && (
          <span
            className={`product_card_badge badge ${badgeClass[product.badge]}`}
          >
            {product.badge}
          </span>
        )}

        {/* Product Actions */}
        <div className="product_card_actions">
          <button
            type="button"
            className="icon_button bg-white text-gray-800 shadow-sm"
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            aria-pressed={isWishlisted}
            onClick={() => setIsWishlisted((previous) => !previous)}
          >
            <Heart
              size={19}
              fill={isWishlisted ? "currentColor" : "none"}
              className={isWishlisted ? "text-red-500" : ""}
            />
          </button>

          <Link
            href={`/products/${product.slug}`}
            className="icon_button bg-white text-gray-800 shadow-sm"
            aria-label={`View ${product.name}`}
          >
            <ShoppingBag size={19} />
          </Link>
        </div>
      </div>

      {/* Product Information */}
      <div className="product_card_content">
        <span className="product_card_category">{product.category}</span>

        <Link href={`/products/${product.slug}`}>
          <h3 className="product_card_title">{product.name}</h3>
        </Link>

        {/* Rating */}
        <div className="product_card_rating flex items-center gap-1">
          <Star size={14} fill="currentColor" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="text-muted-foreground">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="product_card_price">
          <span>{formatPrice(product.price)}</span>

          {product.oldPrice && (
            <span className="product_card_old-price">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
