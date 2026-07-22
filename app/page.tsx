import Header from "./components/Header";
import Hero from "./components/Hero";
import Banner from "./components/Banner";
import Services from "./components/Services";
import Integration from "./components/Integration";
import About from "./components/About";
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
        <Banner />
        <Services />
        <Integration />
        <About />
        {/* <Testimonials /> */}
        {/* <Clients /> */}
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
