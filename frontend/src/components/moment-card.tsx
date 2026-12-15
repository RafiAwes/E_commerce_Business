import Image from "next/image";
import Link from "next/link";
import type { Moment } from "@/data/types";
import { photo } from "@/lib/shop";

export function MomentCard({ moment }: { moment: Moment }) {
  return (
    <Link
      href={`/moments/${moment.slug}`}
      className="group relative block overflow-hidden rounded-lg bg-night"
    >
      <Image
        src={photo(moment.photo, "4:3")}
        alt=""
        width={800}
        height={600}
        sizes="(min-width: 1344px) 420px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="aspect-[16/10] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03] sm:aspect-[4/3]"
      />
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/55 to-transparent p-5 pt-20 text-white">
        <span className="block text-xl leading-tight font-semibold">{moment.name}</span>
        <span className="mt-1 block leading-snug text-white/90">{moment.line}</span>
      </span>
    </Link>
  );
}
