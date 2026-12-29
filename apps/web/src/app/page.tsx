import { Footer } from "@/components/home/footer";
import { Hero } from "@/components/home/hero";
import { Header } from "@/components/site/header";
import { JsonLd } from "@/components/site/json-ld";
import { websiteJsonLd } from "@/lib/json-ld";
import { cn } from "@arshad/ui/lib/cn";

export default function Home() {
  return (
    <>
      <Header
        className={cn(
          "after:starting:scale-x-0 after:starting:opacity-0",
          "motion-safe:after:transition-[scale,opacity]! motion-safe:after:duration-1000",
        )}
      />
      <main className="px-(--layout-padding)">
        <JsonLd schema={websiteJsonLd()} />
        <Hero />
      </main>
      <Footer />
    </>
  );
}
