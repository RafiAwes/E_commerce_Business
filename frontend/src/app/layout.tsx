import type { Metadata } from "next";
import { Anek_Bangla } from "next/font/google";
import { Suspense } from "react";
import { CartDrawer } from "@/components/cart-drawer";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { TabBar, TabBarLinks } from "@/components/tab-bar";
import "./globals.css";

// One variable font for English, Bangla letters and the ৳ sign.
const anek = Anek_Bangla({ variable: "--font-anek", subsets: ["latin", "bengali"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Shopend: everyday things and easy gifts", template: "%s | Shopend" },
  description:
    "Shop home, tech, beauty and toys in Bangladesh, and find the right gift by describing the person. Cash on delivery.",
  openGraph: { siteName: "Shopend", locale: "en_BD", type: "website" },
};

const applyTheme = `try{var t=localStorage.getItem("shopend.theme");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-BD" className={`${anek.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body className="flex min-h-dvh flex-col pb-[4.5rem] lg:pb-0">
        <a href="#main" className="btn btn-primary fixed top-3 left-3 z-50 not-focus:sr-only">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <Suspense fallback={<TabBarLinks path="" />}>
          <TabBar />
        </Suspense>
        <CartDrawer />
      </body>
    </html>
  );
}
