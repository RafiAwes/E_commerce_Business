import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Product } from "@/data/types";
import { ProductGrid } from "@/components/product-card";
import { ProductDetail } from "@/components/product-detail";
import {
  allProducts,
  firstAvailable,
  getProduct,
  inStock,
  photo,
  relatedProducts,
} from "@/lib/shop";

type Props = PageProps<"/product/[slug]">;

const shareImage = (product: Product) =>
  `${photo(firstAvailable(product).photos[0], "1200:630")}&w=1200&q=75&fm=jpg`;

export const generateStaticParams = () => allProducts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
    openGraph: {
      title: product.name,
      description: product.summary,
      images: [{ url: shareImage(product), width: 1200, height: 630, alt: product.name }],
    },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: Pick<Props, "params">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const searchInfo = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    image: shareImage(product),
    offers: {
      "@type": "Offer",
      priceCurrency: "BDT",
      price: (product.price / 100).toFixed(2),
      availability: `https://schema.org/${inStock(product) ? "InStock" : "OutOfStock"}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(searchInfo).replace(/</g, "\\u003c"),
        }}
      />
      {/* The key resets colour, picture and quantity when moving between products. */}
      <ProductDetail key={product.slug} product={product} />
      <section className="wrap mt-20" aria-labelledby="related-title">
        <h2 id="related-title" className="mb-6 text-2xl md:text-3xl">
          You might also like
        </h2>
        <ProductGrid products={relatedProducts(product)} />
      </section>
    </>
  );
}

function ProductSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product"
      className="wrap grid gap-8 pt-20 motion-safe:animate-pulse lg:grid-cols-2 lg:gap-14"
    >
      <div className="aspect-square rounded-lg bg-soft" />
      <div className="space-y-5">
        <div className="h-12 w-3/4 rounded-md bg-soft" />
        <div className="h-20 rounded-md bg-soft" />
        <div className="h-12 w-1/3 rounded-md bg-soft" />
        <div className="h-14 rounded-md bg-soft" />
      </div>
    </div>
  );
}
