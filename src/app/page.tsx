import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { CyberneticBentoGrid } from "@/components/ui/cybernetic-bento-grid";
import { Footer7 } from "@/components/ui/footer-7";

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen bg-black">
      <section className="flex-1">
        <HeroGeometric />
      </section>
      <section className="flex-1">
        <CyberneticBentoGrid />
      </section>
      <Footer7 />
    </main>
  );
}
