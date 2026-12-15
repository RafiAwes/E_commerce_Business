import Image from "next/image";

/** A photo in a fixed shape. `sizes` tells the browser how wide it will be. */
export function Art({
  src,
  alt,
  sizes,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={800}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={`aspect-square w-full bg-soft object-cover ${className}`}
    />
  );
}
