"use client";

import { useCatalog } from "./catalog-provider";
import { ProductVisual } from "./product-visual";

export function ComboVisual({ index }: { index: number }) {
  const { products } = useCatalog();
  const picks = Array.from({ length: 3 }, (_, offset) => products[(index * 3 + offset) % Math.max(products.length, 1)]);

  return (
    <div className={`combo-visual combo-visual-${index + 1}`} aria-label={`Hình minh họa combo ${index + 1}`}>
      {picks.map((product, offset) => <div className={`combo-visual-item combo-visual-item-${offset + 1}`} key={product?.id ?? offset}>
        <ProductVisual image={product?.image} position={product?.imagePosition} />
      </div>)}
      <span className="combo-visual-index">0{index + 1}</span>
    </div>
  );
}
