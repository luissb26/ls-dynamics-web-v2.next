import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Transformation } from "@/components/transformation";
import { PainPoints } from "@/components/pain-points";
import { CaseStudies } from "@/components/case-studies";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { WhyUs } from "@/components/why-us";
import { ClosingCta } from "@/components/closing-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-deep">
      <Navbar />
      <Hero />
      <Transformation />
      <PainPoints />
      <CaseStudies />
      <Process />
      <Services />
      <WhyUs />
      <ClosingCta />
      <Footer />
    </main>
  );
}
