import React from "react";
import university_yard from "../../assets/image1.jpg";
import hero_background from "../../assets/university_yard.avif";
import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Hero Section */}
      <section
        className="relative text-white py-32 px-6 text-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${hero_background})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700/80 to-purple-700/70"></div>

        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Welcome to Sunrise University
          </h1>
          <p className="text-lg md:text-2xl mb-8 opacity-90">
            Empowering students to learn, grow, and innovate
          </p>

          <NavLink to="/register">
            <span className="inline-block bg-white text-blue-600 font-semibold py-3 px-6 rounded-xl shadow-lg hover:bg-gray-100 transition">
              Register Now
            </span>
          </NavLink>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-12">
          Why Choose Us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">🎓</div>
            <h3 className="font-semibold text-xl mb-2">Expert Faculty</h3>
            <p className="text-gray-600 text-sm font-bold">
              Learn from experienced professors and industry professionals.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">💻</div>
            <h3 className="font-semibold text-xl mb-2">Modern Labs</h3>
            <p className="text-gray-600 text-sm font-bold">
              Access state-of-the-art labs and hands-on practical experience.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="font-semibold text-xl mb-2">Student Community</h3>
            <p className="text-gray-600 text-sm">
              Join a vibrant campus life with clubs, events, and networking.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gradient-to-r from-purple-50 to-blue-50 py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-blue-700 mb-4">
              About Sunrise University
            </h2>
            <p className="text-gray-700 mb-4">
              Sunrise University has been shaping minds and fostering innovation
              for over 50 years. Our students excel academically while developing
              creativity and leadership skills.
            </p>
            <p className="text-gray-700">
              Join a community that values learning, growth, and collaboration.
              Your future starts here.
            </p>
          </div>
          <img
            src={university_yard}
            alt="Campus"
            className="rounded-2xl shadow-lg opacity-70"
          />
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section id="register" className="py-20 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-6">
          Ready to Join Us?
        </h2>
        <p className="text-gray-700 mb-8">
          Take the first step in your academic journey. Register today and be
          part of our vibrant community!
        </p>
        <NavLink to="/register">
          <span className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-8 rounded-xl shadow-lg hover:opacity-90 transition">
            Get Started
          </span>
        </NavLink>
      </section>
    </div>
  );
};

export default Home;
