const team = [
  {
    name: "Dr. Sarah Chen, DDS",
    role: "General & Cosmetic Dentistry",
    bio: "Dr. Chen has over 15 years of experience and is passionate about creating beautiful, healthy smiles. She earned her DDS from UCSF School of Dentistry and stays current with the latest advances in dental care.",
    initials: "SC",
  },
  {
    name: "Dr. Michael Rivera, DMD",
    role: "Orthodontics & Pediatric Dentistry",
    bio: "Dr. Rivera specializes in orthodontics and pediatric care, making every visit comfortable for patients of all ages. He received his DMD from Tufts University School of Dental Medicine.",
    initials: "MR",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Meet Your Dental Team
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Experienced, caring professionals dedicated to your comfort and
            dental health.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">
                  {member.initials}
                </span>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900">
                  {member.name}
                </h3>
                <p className="text-teal-600 font-medium mt-1">{member.role}</p>
                <p className="text-gray-600 mt-4 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
