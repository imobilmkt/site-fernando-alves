import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Process from "@/components/Process";
import About from "@/components/About";
import InvestmentCase from "@/components/InvestmentCase";
import FAQ from "@/components/FAQ";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <InvestmentCase />
        <Services />
        <Gallery />
        <Process />
        <FAQ />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
