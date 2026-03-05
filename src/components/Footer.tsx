export default function Footer() {
  return (
    <footer id="book" className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">
              Fremont Family Dental
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Providing quality dental care for the Fremont community and
              surrounding areas since 2010.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="hover:text-teal-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-teal-400 transition-colors">
                  Our Team
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-teal-400 transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#hours" className="hover:text-teal-400 transition-colors">
                  Hours &amp; Location
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-400">
              <li>3900 Mowry Ave, Fremont, CA 94538</li>
              <li>
                <a
                  href="tel:+15105551234"
                  className="hover:text-teal-400 transition-colors"
                >
                  (510) 555-1234
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@fremontfamilydental.com"
                  className="hover:text-teal-400 transition-colors"
                >
                  info@fremontfamilydental.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Fremont Family Dental. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
