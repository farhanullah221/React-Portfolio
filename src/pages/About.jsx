import React from "react";

const team = [
  {
    name: "Sofia Lee",
    role: "CEO & Founder",
    image: "https://i.pravatar.cc/150?img=47",
  },
  {
    name: "Daniel Kim",
    role: "Head of Product",
    image: "https://i.pravatar.cc/150?img=56",
  },
  {
    name: "Amina Yusuf",
    role: "Design Lead",
    image: "https://i.pravatar.cc/150?img=32",
  },
];

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 space-y-20">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
          About Our Company
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We help businesses grow by creating innovative digital solutions with
          a focus on impact, speed, and partnership.
        </p>
        <img
          src="https://source.unsplash.com/1200x400/?office,teamwork"
          alt="Office"
          className="rounded-xl mt-12 shadow-lg mx-auto"
        />
      </section>

      {/* Mission Section */}
      <section className="text-center">
        <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Our mission is to empower startups and enterprises with tools and
          technology that accelerate their digital transformation journey. We
          value creativity, collaboration, and long-term relationships built on
          trust.
        </p>
      </section>

      {/* Team Section */}
      <section>
        <h2 className="text-3xl font-semibold text-center mb-12">
          Meet the Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {team.map((member, index) => (
            <div
              key={index}
              className="text-center bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-sm text-gray-500">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center">
        <h2 className="text-2xl font-semibold mb-4">Want to work with us?</h2>
        <p className="text-gray-600 mb-6">
          Let’s build something great together. Reach out and let’s chat.
        </p>
        <button className="bg-blue-600 text-white px-8 py-4 rounded-full font-medium hover:bg-blue-700 transition-colors relative">
          Contact Us
          <div className="absolute -z-10 w-full h-full rounded-full bg-blue-600/50 blur-xl top-0 left-0"></div>
        </button>
      </section>
    </div>
  );
};

export default About;
