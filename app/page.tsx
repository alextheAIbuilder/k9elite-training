import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import Philosophy from "@/components/Philosophy";
import Trainers from "@/components/Trainers";
import BeforeAfter from "@/components/BeforeAfter";
import Pricing from "@/components/Pricing";
import Guarantee from "@/components/Guarantee";
import Reviews from "@/components/Reviews";
import EnrollForm from "@/components/EnrollForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Programs />
      <Philosophy />
      <Trainers />
      <BeforeAfter />
      <Pricing />
      <Guarantee />
      <Reviews />
      <EnrollForm />
      <Footer />
    </main>
  );
}
