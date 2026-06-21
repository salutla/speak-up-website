import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import LanguageTracks from "@/components/LanguageTracks";
import ForWho from "@/components/ForWho";
import Program from "@/components/Program";
import Included from "@/components/Included";
import Coach from "@/components/Coach";
import Testimonials from "@/components/Testimonials";
import Guarantee from "@/components/Guarantee";
import Pricing from "@/components/Pricing";
import LeadForm from "@/components/LeadForm";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { isLocale } from "@/lib/i18n";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();

  return (
    <>
      <Header />
      <Countdown />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Coach />
        <LanguageTracks />
        <ForWho />
        <Program />
        <Included />
        <Testimonials />
        <Guarantee />
        <Pricing />
        <LeadForm />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
