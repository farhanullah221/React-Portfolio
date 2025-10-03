import React from "react";
import { BiTime } from "react-icons/bi";
import { BsStack, BsChevronLeft, BsChevronRight } from "react-icons/bs";
import { FiSettings } from "react-icons/fi";
import { HiLightBulb } from "react-icons/hi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const services = [
  {
    icon: <BsStack className="w-10 h-10 text-indigo-600" />,
    title: "Web Design",
    description: "Crafting responsive, modern websites tailored to your goals.",
  },
  {
    icon: <HiLightBulb className="w-10 h-10 text-yellow-400" />,
    title: "Ad Creatives",
    description: "Engaging visuals that drive clicks and conversions.",
  },
  {
    icon: <FiSettings className="w-10 h-10 text-red-400" />,
    title: "Automation",
    description: "Save time with streamlined, smart business automation.",
  },
  {
    icon: <BiTime className="w-10 h-10 text-cyan-500" />,
    title: "Infographics",
    description: "Visual storytelling that simplifies complex data.",
  },
];

const testimonials = [
  {
    name: "Robin Ayala Doe",
    image: "https://randomuser.me/api/portraits/men/77.jpg",
    text: "Amazing experience! The team was super responsive and nailed every request we had.",
  },
  {
    name: "John De Marli",
    image: "https://randomuser.me/api/portraits/women/90.jpg",
    text: "They brought our vision to life with stunning visuals and smooth UX.",
  },
  {
    name: "Rowhan Smith",
    image: "https://randomuser.me/api/portraits/men/90.jpg",
    text: "Absolutely professional, fast, and high-quality work. Highly recommend.",
  },
  {
    name: "Sarah Johnson",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
    text: "The design was spot-on, and they delivered everything ahead of schedule.",
  },
];

const AboutPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 space-y-32">
      {/* Hero */}
      <section className="text-center relative">
        <img
          src="https://source.unsplash.com/1600x500/?technology,office"
          alt="Team working"
          className="w-full h-96 object-cover rounded-xl shadow-lg"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-white px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Empowering Digital Innovation
            </h1>
            <p className="text-lg max-w-2xl mx-auto">
              We're a creative tech agency focused on crafting experiences that
              drive business growth and user delight.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="text-center max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          To merge creativity with cutting-edge technology to build powerful
          digital products. We’re passionate about user-first design,
          innovation, and long-term partnerships.
        </p>
      </section>

      {/* Services */}
      <section>
        <h2 className="text-4xl font-bold text-center mb-12">What We Offer</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 text-center hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="mb-4 flex justify-center">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section>
        <h2 className="text-4xl font-bold text-center mb-12">Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            "https://i.pravatar.cc/150?img=32",
            "https://i.pravatar.cc/150?img=48",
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
              <p className="text-gray-500 text-sm">Creative Specialist</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Client Feedback</h2>
          <p className="text-gray-600">
            What our clients say about working with us
          </p>
        </div>

        <Swiper
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          spaceBetween={30}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          modules={[Navigation]}
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index} className="h-full py-4">
              <div className="bg-white p-6 rounded-lg shadow-md text-center h-full flex flex-col">
                <img
                  src={t.image}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                  alt={t.name}
                />
                <div className="text-yellow-400 mb-2">{"⭐".repeat(5)}</div>
                <h3 className="text-xl font-semibold mb-2">{t.name}</h3>
                <p className="text-gray-600 text-sm">{t.text}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex justify-center gap-4 mt-6">
          <button className="swiper-button-prev-custom w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition">
            <BsChevronLeft className="size-6" />
          </button>
          <button className="swiper-button-next-custom w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition">
            <BsChevronRight className="size-6" />
          </button>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-12 px-4 bg-indigo-600 rounded-xl text-white">
        <h2 className="text-3xl font-semibold mb-4">
          Let’s Create Something Great
        </h2>
        <p className="mb-6 max-w-xl mx-auto text-lg">
          Got a project in mind? Reach out and let’s bring it to life together.
        </p>
        <button className="bg-white text-indigo-600 px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition">
          Contact Us
        </button>
      </section>
    </div>
  );
};

export default AboutPage;
