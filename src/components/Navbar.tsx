export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#" className="flex items-center gap-2">
            <svg
              className="w-8 h-8 text-teal-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <span className="text-xl font-bold text-gray-900">
              Fremont Family Dental
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#services"
              className="text-gray-600 hover:text-teal-600 transition-colors"
            >
              Services
            </a>
            <a
              href="#team"
              className="text-gray-600 hover:text-teal-600 transition-colors"
            >
              Our Team
            </a>
            <a
              href="#reviews"
              className="text-gray-600 hover:text-teal-600 transition-colors"
            >
              Reviews
            </a>
            <a
              href="#hours"
              className="text-gray-600 hover:text-teal-600 transition-colors"
            >
              Hours &amp; Location
            </a>
            <a
              href="#book"
              className="bg-teal-600 text-white px-5 py-2 rounded-full hover:bg-teal-700 transition-colors font-medium"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
