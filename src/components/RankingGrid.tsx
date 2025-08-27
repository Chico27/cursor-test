import React from "react";
import ProductCard, { Product } from "./ProductCard";

export default function RankingGrid({
  title,
  products,
}: {
  title: string;
  products: Product[];
}) {
  return (
    <section className="w-full">
      <div className="flex items-end justify-between mb-3">
        <h2 className="text-xl font-bold">{title}</h2>
        <a className="text-sm text-[#007185] hover:underline cursor-pointer">もっと見る</a>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}


