import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Browser } from "@/components/browser";
import { GridSkeleton } from "@/components/product-card";
import { allCategories, getCategory } from "@/lib/shop";

type Props = PageProps<"/category/[slug]">;

export const generateStaticParams = () => allCategories.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).slug);
  return category ? { title: category.name, description: category.blurb } : {};
}

export default function CategoryPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="wrap pt-10">
          <GridSkeleton />
        </div>
      }
    >
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: Pick<Props, "params">) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  return (
    <>
      <div className="wrap border-b border-line pt-8 pb-6 md:pt-10">
        <h1 className="text-3xl md:text-4xl">{category.name}</h1>
        <p className="mt-1 text-muted">{category.blurb}</p>
      </div>
      <div className="wrap mt-8">
        <Suspense fallback={<GridSkeleton />}>
          <Browser category={category.slug} />
        </Suspense>
      </div>
    </>
  );
}
