import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-serif text-2xl tracking-wide text-sage-900">Fremont Family Dental</div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-widest uppercase text-gray-500">
            <a href="#services" className="hover:text-sage-900 transition-colors">Services</a>
            <a href="#team" className="hover:text-sage-900 transition-colors">Team</a>
            <a href="#book" className="bg-sage-900 text-white px-6 py-3 rounded-full hover:bg-sage-800 transition-colors tracking-widest">Book Visit</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&q=85" 
            alt="Dental Office" 
            fill 
            className="object-cover object-center"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mt-16">
          <h1 className="font-serif text-7xl md:text-9xl tracking-tight mb-6">Your Smile,<br/><span className="italic font-light">Perfected.</span></h1>
          <p className="text-lg md:text-2xl font-light tracking-wide text-white/90 mb-10 max-w-2xl mx-auto">
            Comprehensive, luxury dental care for every stage of life. Right here in Fremont.
          </p>
          <a href="#book" className="inline-block bg-white text-sage-900 px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-gray-100 transition-colors">
            Request Appointment
          </a>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-200">
          <div>
            <div className="text-3xl font-serif text-sage-900 mb-2">4.9/5</div>
            <div className="text-xs uppercase tracking-widest text-gray-500">Patient Rating</div>
          </div>
          <div>
            <div className="text-3xl font-serif text-sage-900 mb-2">15+</div>
            <div className="text-xs uppercase tracking-widest text-gray-500">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl font-serif text-sage-900 mb-2">Same-Day</div>
            <div className="text-xs uppercase tracking-widest text-gray-500">Emergency Care</div>
          </div>
          <div>
            <div className="text-3xl font-serif text-sage-900 mb-2">All Major</div>
            <div className="text-xs uppercase tracking-widest text-gray-500">Insurances</div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-32 max-w-7xl mx-auto px-6">
        <h2 className="font-serif text-5xl md:text-6xl mb-20 text-center">What We Offer</h2>
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-20">
          {[
            { num: "01", title: "General Dentistry", desc: "Routine cleanings, exams, and preventative care to keep your smile healthy." },
            { num: "02", title: "Cosmetic", desc: "Veneers, bonding, and total smile makeovers tailored to your facial structure." },
            { num: "03", title: "Orthodontics", desc: "Clear aligners and traditional braces for perfectly straight teeth." },
            { num: "04", title: "Pediatric", desc: "Gentle, fear-free dental care designed specifically for children." },
            { num: "05", title: "Restorative", desc: "Crowns, bridges, and implants to restore function and confidence." },
            { num: "06", title: "Emergency", desc: "Fast relief for toothaches, chipped teeth, and other urgent issues." }
          ].map((svc) => (
            <div key={svc.num} className="group cursor-pointer">
              <div className="text-sage-900/30 font-serif text-6xl mb-4 group-hover:text-sage-900 transition-colors">{svc.num}</div>
              <h3 className="text-3xl font-serif mb-4">{svc.title}</h3>
              <p className="text-gray-500 leading-relaxed text-lg">{svc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING / GHL FORM */}
      <section id="book" className="bg-sage-900 py-32 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-5xl md:text-6xl mb-6">Ready for a Better Visit?</h2>
          <p className="text-sage-100 text-xl mb-12 font-light">Leave your details below and our front desk will text you to confirm your appointment within 2 hours.</p>
          
          <form className="bg-white rounded-3xl p-8 md:p-12 text-left shadow-2xl text-foreground">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">First Name</label>
                <input type="text" className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-sage-900 transition-colors" placeholder="Jane" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Last Name</label>
                <input type="text" className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-sage-900 transition-colors" placeholder="Doe" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Phone</label>
                <input type="tel" className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-sage-900 transition-colors" placeholder="(510) 555-0000" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email</label>
                <input type="email" className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-sage-900 transition-colors" placeholder="jane@example.com" />
              </div>
            </div>
            <div className="mb-10">
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">How can we help?</label>
              <select className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-sage-900 transition-colors bg-white">
                <option>New Patient Exam</option>
                <option>Toothache / Emergency</option>
                <option>Cosmetic Consultation</option>
                <option>Other</option>
              </select>
            </div>
            <button type="button" className="w-full bg-sage-900 text-white py-4 rounded-full font-medium tracking-widest uppercase hover:bg-sage-800 transition-colors">
              Request Appointment
            </button>
          </form>
        </div>
      </section>
      
      <footer className="bg-black text-white py-12 text-center text-sm text-gray-500">
        <p>© 2026 Fremont Family Dental. All rights reserved.</p>
      </footer>
    </main>
  );
}
