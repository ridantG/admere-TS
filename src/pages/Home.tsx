import Navbar from "../components/common/Navbar";
import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import WhoItsFor from "../components/home/WhoItsFor";
import WhyDifferent from "../components/home/WhyDifferent";
import SimpleProcess from "../components/home/SimpleProcess";
import FeaturedContests from "../components/home/FeaturedContests";
import Testimonials from "../components/home/Testimonials";
import FAQs from "../components/home/FAQs";
import FinalCTA from "../components/home/FinalCTA";
import ContactLead from "../components/home/ContactLead";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="bg-white rounded-2xl shadow-[var(--shadow-soft)] px-8">
          <Navbar />
        </div>
      </div>

      <Hero />

        <Stats />
      <WhoItsFor />
      <WhyDifferent />

      <SimpleProcess />
      <FeaturedContests />
      <Testimonials />
       <FAQs />
      <FinalCTA />
      <ContactLead />
<Footer />

      <div className="max-w-7xl mx-auto px-6">
      </div>
    </>
  );
}
