import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Team from "@/components/Team";
import Reviews from "@/components/Reviews";
import HoursLocation from "@/components/HoursLocation";
import Footer from "@/components/Footer";
import BookButton from "@/components/BookButton";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      <Team />
      <Reviews />
      <HoursLocation />
      <Footer />
      <BookButton />
      <ChatWidget />
    </main>
  );
}
