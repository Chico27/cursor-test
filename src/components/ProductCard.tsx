import Image from "next/image";
import React from "react";

export type Product = {
  id: string;
  title: string;
  image: string;
  price: number;
  rating?: number;
  platform?: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-md border border-gray-200 overflow-hidden hover:shadow-sm transition-shadow">
      <div className="p-3 flex flex-col items-center">
        <Image
          src={product.image}
          alt={product.title}
          width={180}
          height={180}
          className="object-contain h-[180px] w-auto"
        />
        <a className="mt-2 text-sm line-clamp-2 cursor-pointer hover:underline text-[#007185] text-center">
          {product.title}
        </a>
        {product.platform && (
          <div className="text-xs text-gray-500 mt-1">{product.platform}</div>
        )}
        {product.rating !== undefined && (
          <div className="mt-1 text-xs text-yellow-600">★ {product.rating.toFixed(1)}</div>
        )}
        <div className="mt-2 font-bold">¥{product.price.toLocaleString()}</div>
      </div>
    </div>
  );
}


