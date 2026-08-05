import Link from "next/link";
import { AddToCart } from "@/components/cart/AddToCart";
import { img } from "@/lib/assets";

type Product = {
  slug: string;
  name: string;
  price: string;
  priceCents: number;
  description: string;
  category: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const image = img(`product-${product.slug}`, product.name);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-surface deckle">
      <Link href={`/shop/${product.slug}`} className="block overflow-hidden">
        <img
          src={image}
          alt={product.name}
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="text-[10px] uppercase tracking-[0.22em] text-accent">
          {product.category}
        </div>
        <h3 className="mt-3 font-title text-2xl leading-tight text-ink">
          <Link href={`/shop/${product.slug}`} className="link-underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">
          {product.description}
        </p>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-5">
          <span className="font-title text-xl text-ink">{product.price}</span>
          <AddToCart
            product={{
              id: product.slug,
              name: product.name,
              priceCents: product.priceCents,
              imageUrl: image,
              href: `/shop/${product.slug}`,
            }}
            className="rounded-full bg-primary px-5 py-2.5 text-[13px] font-medium text-page transition hover:brightness-110"
          >
            Add to bag
          </AddToCart>
        </div>
      </div>
    </article>
  );
}
