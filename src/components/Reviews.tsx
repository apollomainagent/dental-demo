const reviews = [
  {
    name: "Jennifer L.",
    rating: 5,
    text: "Best dental experience I've ever had! Dr. Chen is so gentle and thorough. My whole family comes here now.",
    date: "2 weeks ago",
  },
  {
    name: "David M.",
    rating: 5,
    text: "Dr. Rivera was amazing with my kids. They actually look forward to their dental visits now. Highly recommend!",
    date: "1 month ago",
  },
  {
    name: "Priya S.",
    rating: 5,
    text: "Had an emergency toothache and they got me in the same day. Professional, fast, and compassionate care.",
    date: "3 weeks ago",
  },
  {
    name: "Robert K.",
    rating: 4,
    text: "Great office, modern equipment, and friendly staff. The online booking makes scheduling super easy.",
    date: "2 months ago",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < count ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-5xl font-bold text-gray-900">4.9</span>
            <div>
              <Stars count={5} />
              <p className="text-sm text-gray-500 mt-1">Based on 200+ reviews</p>
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            What Our Patients Say
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow"
            >
              <Stars count={review.rating} />
              <p className="mt-4 text-gray-700 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-semibold text-gray-900">
                  {review.name}
                </span>
                <span className="text-sm text-gray-400">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
