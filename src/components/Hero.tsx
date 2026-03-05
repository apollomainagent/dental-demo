export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-teal-50 via-white to-cyan-50 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-800 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
            Accepting New Patients
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Your Family&apos;s Smile,{" "}
            <span className="text-teal-600">Our Priority</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl">
            Trusted dental care for the whole family in Fremont, CA. From routine
            cleanings to cosmetic treatments, we&apos;re here to give you a
            smile you love.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#book"
              className="inline-flex items-center justify-center bg-teal-600 text-white px-8 py-3.5 rounded-full text-lg font-semibold hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/25"
            >
              Book an Appointment
            </a>
            <a
              href="tel:+15105551234"
              className="inline-flex items-center justify-center border-2 border-teal-600 text-teal-600 px-8 py-3.5 rounded-full text-lg font-semibold hover:bg-teal-50 transition-colors"
            >
              (510) 555-1234
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-teal-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Most insurance accepted
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-teal-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Evening &amp; Saturday hours
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-teal-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Same-day emergency care
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
