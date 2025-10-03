import React from "react";
import { BiTime } from "react-icons/bi";
import { BsStack } from "react-icons/bs";
import { FiSettings } from "react-icons/fi";
import { HiLightBulb } from "react-icons/hi";

const services = [
  {
    icon: <BsStack className="w-8 h-8 text-indigo-600" />,
    title: "Web Design",
    description: "One for all and all for one, Muskehounds are always ready.",
  },
  {
    icon: <HiLightBulb className="w-8 h-8 text-amber-400" />,
    title: "Ad-Creatives",
    description: "Alphabet Village and the subline of her own road.",
  },
  {
    icon: <FiSettings className="w-8 h-8 text-red-400" />,
    title: "Automation",
    description: "Little Blind Text should turn around and return.",
  },
  {
    icon: <BiTime className="w-8 h-8 text-cyan-400" />,
    title: "Infographics",
    description: "Nothing the copy said could convince her.",
  },
];

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 space-y-28">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 leading-tight">
          We Build Ideas into Digital Reality
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Our team crafts engaging, user-centric products that drive real value.
          From concept to execution, we partner with forward-thinking companies
          to build tomorrow’s digital solutions.
        </p>
      </section>

      {/* Mission Section */}
      <section className="text-center">
        <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
        <p className="text-gray-600 max-w-3xl mx-auto text-lg">
          To create experiences that not only function flawlessly but also
          inspire. We believe in the power of collaboration, innovation, and
          pushing boundaries to achieve extraordinary results.
        </p>
      </section>

      {/* Services Highlight Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-12">
          What We Do Best
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="mb-4 flex justify-center">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section>
        <h2 className="text-3xl font-semibold text-center mb-12">
          Meet the Team
        </h2>
        <img
          src="/src/assets/WhatsApp Image 4.jpeg"
          alt="Team working"
          className=" h-120 w-100 mb-10 rounded-xl mt-12 shadow-lg mx-auto"
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            "https://i.pravatar.cc/150?img=48",
            "https://i.pravatar.cc/150?img=32",
            "https://i.pravatar.cc/150?img=56",
          ].map((img, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg"
            >
              <img
                src={img}
                alt={`Team member ${i + 1}`}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold">Team Member {i + 1}</h3>
              <p className="text-gray-500 text-sm">Role Here</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <h2 className="text-2xl font-semibold mb-4">Want to work together?</h2>
        <p className="text-gray-600 mb-6">
          Let’s talk about your next big idea and how we can help bring it to
          life.
        </p>

        <button className="bg-indigo-600 text-white px-8 py-4 rounded-full font-medium hover:bg-indigo-700 transition-colors relative">
          Get in Touch
          <div className="absolute -z-10 w-full h-full rounded-full bg-indigo-500/40 blur-xl top-0 left-0"></div>
        </button>
      </section>
    </div>
  );
};

export default About;
