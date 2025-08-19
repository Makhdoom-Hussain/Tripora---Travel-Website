import Hero from "./_components/Hero/Hero";
import Navbar from "./_components/Navbar/Navbar";
import Places from "./_components/Places/Places";
import PackagesTour from "./_components/PackagesTour/PackagesTour";
import Gallery from "./_components/Gallery/Gallery";
import AboutSection from "./_components/About/About";
import Contact from "./_components/Contact/Contact";
import Footer from "./_components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <Places />
      <PackagesTour />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}
