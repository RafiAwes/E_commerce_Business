import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GridSkeleton, ProductGrid } from "@/components/product-card";
import { allMoments, allProducts, getMoment, inStock, photo } from "@/lib/shop";

type Props = PageProps<"/moments/[slug]">;

export const generateStaticParams = () => allMoments.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const moment = getMoment((await params).slug);
  return moment ? { title: moment.name, description: moment.line } : {};
}

export default function MomentPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="wrap pt-10">
          <GridSkeleton />
        </div>
      }
    >
      <MomentContent params={params} />
    </Suspense>
  );
}

async function MomentContent({ params }: Pick<Props, "params">) {
  const moment = getMoment((await params).slug);
  if (!moment) notFound();
  const products = allProducts
    .filter((p) => p.moments.includes(moment.slug))
    .sort((a, b) => Number(inStock(b)) - Number(inStock(a)));

  return (
    <>
      <div className="relative flex min-h-64 items-end bg-night text-white md:min-h-80">
        <Image
          src={photo(moment.photo, "5:2")}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 to-black/25" />
        <div className="wrap relative py-7">
          <Link href="/moments" className="inline-block py-2 underline underline-offset-4">
            All moments
          </Link>
          <h1 className="text-3xl md:text-5xl">{moment.name}</h1>
          <p className="mt-1 text-lg">{moment.line}</p>
        </div>
      </div>
      <div className="wrap mt-10">
        <h2 className="sr-only">Products for {moment.name}</h2>
        <ProductGrid products={products} eager={4} />
      </div>
    </>
  );
}
