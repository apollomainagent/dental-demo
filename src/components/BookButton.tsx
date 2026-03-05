"use client";

import { useEffect, useState } from "react";

export default function BookButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="#book"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-teal-600 text-white px-8 py-3.5 rounded-full font-semibold shadow-xl shadow-teal-600/30 hover:bg-teal-700 transition-all hover:scale-105 md:hidden"
    >
      Book Appointment
    </a>
  );
}
