import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/assets";
import { AddToCart } from "@/components/cart/AddToCart";
import SectionHeading from "@/components/sections/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { SEOHead } from "@/components/seo/SEOHead";
import { productSchema } from "@/lib/seo/structured-data";
import { brandInfo } from "@/lib/brand";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return siteConfig.products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = siteConfig.products.find((p) => p.slug === slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/shop/${product.slug}` },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = siteConfig.products.find((p) => p.slug === slug);
  if (!product) notFound();

  const image = img(`product-${product.slug}`, product.name);
  const related = siteConfig.products.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <SEOHead
        title={`${product.name} — ${siteConfig.company.name}`}
        description={product.description}
        path={`/shop/${product.slug}`}
        ogType="product"
        jsonLd={productSchema({
          product: {
            name: product.name,
            description: product.description,
            slug: product.slug,
            image,
            price: product.priceCents / 100,
            currency: "NGN",
            availability: "InStock",
          },
          brand: brandInfo,
          productUrl: `${siteConfig.seo.siteUrl}/shop/${product.slug}`,
        })}
      />
      <main>
        <section className="bg-page pb-16 pt-36 md:pt-44">
          <div className="shell">
            <nav className="text-[12px] uppercase tracking-[0.18em] text-ink-faint">
              <Link href="/shop" className="link-underline">
                Shop
              </Link>
              <span className="mx-2">/</span>
              <span className="text-ink-soft">{product.category}</span>
            </nav>

            <div className="mt-10 grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <img
                  src={image}
                  alt={product.name}
                  className="w-full rounded-md object-cover deckle"
                />
              </div>

              <div className="lg:col-span-5">
                <div className="eyebrow">{product.category}</div>
                <h1 className="mt-4 font-title text-[clamp(34px,5vw,58px)] leading-[1.04] tracking-[-0.02em] text-ink">
                  {product.name}
                </h1>
                <div className="mt-6 font-title text-3xl text-accent">{product.price}</div>
                <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">
                  {product.description}
                </p>

                <AddToCart
                  product={{
                    id: product.slug,
                    name: product.name,
                    priceCents: product.priceCents,
                    imageUrl: image,
                    href: `/shop/${product.slug}`,
                  }}
                  className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-medium text-page transition hover:brightness-110"
                >
                  Add to bag
                </AddToCart>

                <dl className="mt-10 space-y-4 border-t border-border pt-7 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-faint">Paper</dt>
                    <dd className="text-ink">600gsm cotton, deckle edge</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-faint">Made in</dt>
                    <dd className="text-ink">Yaba, Lagos</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-faint">Dispatch</dt>
                    <dd className="text-ink">3–5 working days</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-faint">Shipping</dt>
                    <dd className="text-ink">Worldwide</dd>
                  </div>
                </dl>

                <p className="mt-8 text-[14px] leading-relaxed text-ink-faint">
                  Need this personalised or in a different quantity?{" "}
                  <Link href="/contact" className="link-underline text-accent">
                    Send us a note
                  </Link>{" "}
                  and we will quote the run.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad bg-shell paper-grain">
          <div className="shell">
            <SectionHeading eyebrow="You may also like" title="More from the shop" />
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
