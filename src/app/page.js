import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex-1">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <div className="py-16 bg-brand-light-green/10">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif font-bold text-brand-green mb-6">Want to make a difference?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Your support can help us reach more villages and provide essential healthcare to those in need.
          </p>
          <a href="#donate" className="inline-block px-8 py-4 bg-brand-orange text-white rounded-full font-semibold hover:bg-orange-600 transition-colors shadow-lg">
            Donate Today
          </a>
        </div>
      </div>
      <Footer />
    </main>
  );
}
