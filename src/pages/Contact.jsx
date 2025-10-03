import React from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 space-y-16">
      {/* Hero */}
      
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Get in Touch
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          We'd love to hear from you. Whether you have a question, a project
          idea, or just want to say hi — our inbox is always open!
        </p>
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div>
          <FiMail className="mx-auto text-indigo-600 text-3xl mb-2" />
          <h3 className="text-xl font-semibold">farhansalikh@gmail.com</h3>
          <p className="text-gray-600">support@farhansalih</p>
        </div>
        <div>
          <FiPhone className="mx-auto text-indigo-600 text-3xl mb-2" />
          <h3 className="text-xl font-semibold">Call Us</h3>
          <p className="text-gray-600">+92 3149813410</p>
        </div>
        <div>
          <FiMapPin className="mx-auto text-indigo-600 text-3xl mb-2" />
          <h3 className="text-xl font-semibold">Visit Us</h3>
          <p className="text-gray-600">NUST H-12 islamabad</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-white p-8 rounded-2xl shadow-md max-w-3xl mx-auto">
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 rounded-lg p-4 w-full"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-lg p-4 w-full"
              required
            />
          </div>
          <input
            type="text"
            placeholder="Subject"
            className="border border-gray-300 rounded-lg p-4 w-full"
            required
          />
          <textarea
            rows="5"
            placeholder="Your Message"
            className="border border-gray-300 rounded-lg p-4 w-full"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Social Media */}
      <div className="text-center space-x-4">
        <a
          href="#"
          className="inline-block text-gray-500 hover:text-indigo-600"
        >
          <FaFacebook className="inline text-2xl" />
        </a>
        <a
          href="#"
          className="inline-block text-gray-500 hover:text-indigo-600"
        >
          <FaTwitter className="inline text-2xl" />
        </a>
        <a
          href="#"
          className="inline-block text-gray-500 hover:text-indigo-600"
        >
          <FaInstagram className="inline text-2xl" />
        </a>
        <a
          href="#"
          className="inline-block text-gray-500 hover:text-indigo-600"
        >
          <FaLinkedin className="inline text-2xl" />
        </a>
      </div>
    </div>
  );
};

export default Contact;
