import Image from "next/image";
import { Suspense } from "react";
import { photo } from "@/lib/shop";

/** Form on one side, a photo beside it when there's room. */
export function AuthPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="wrap grid items-center gap-16 pt-8 md:pt-10 lg:grid-cols-2">
      <div className="mx-auto w-full max-w-md min-w-0">
        <Suspense
          fallback={
            <>
              <h1 className="text-3xl md:text-4xl">{title}</h1>
              <div
                className="mt-7 h-96 rounded-lg bg-soft"
                role="status"
                aria-label="Loading form"
              />
            </>
          }
        >
          {children}
        </Suspense>
      </div>
      <Image
        src={photo("1757969704802-4d0050f038d7", "1:1")}
        alt=""
        width={800}
        height={800}
        sizes="(min-width: 1024px) 50vw, 1px"
        className="hidden h-[40rem] w-full rounded-lg bg-soft object-cover lg:block"
      />
    </div>
  );
}
