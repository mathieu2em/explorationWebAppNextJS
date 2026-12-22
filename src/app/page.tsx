import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import TattooCarousel from "@/components/TattooCarousel";
import SocialFeed from "@/components/SocialFeed";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TattooCarousel />
        <AboutMe />
        <SocialFeed />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
