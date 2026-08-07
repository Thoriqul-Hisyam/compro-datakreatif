import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import AddOns from "./components/AddOns";
import Integration from "./components/Integration";
import About from "./components/About";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Clients from "./components/Clients";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutUs />
        <Services />
        <AddOns />
        <Integration />
        <About />
        <Pricing />
        {/* <Testimonials /> */}
        <Clients />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
