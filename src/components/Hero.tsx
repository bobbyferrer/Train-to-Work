import React from "react";
import { ArrowRight, PlayCircle } from "lucide-react";
import { useScrollToSection } from "../hooks/useScrollToSection";

const Hero = () => {
  const scrollToSection = useScrollToSection();

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#453b79] via-purple-700 to-indigo-800 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Transform Your Career with
            <span className="block bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Digital Skills
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-purple-100 max-w-3xl mx-auto leading-relaxed">
            Join hundreds of Filipinos who've successfully launched their online
            careers. Get real-world digital skills that employers actually want.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={() => scrollToSection("services")}
              className="group bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:from-yellow-300 hover:to-orange-300 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center gap-2"
            >
              Start Your Journey
              <ArrowRight
                className="group-hover:translate-x-1 transition-transform duration-200"
                size={20}
              />
            </button>

            <button
              onClick={() => scrollToSection("about")}
              className="group flex items-center gap-2 text-purple-100 hover:text-white px-6 py-3 rounded-full border border-purple-300 hover:border-white transition-all duration-300"
            >
              <PlayCircle size={20} />
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">
                2000+
              </div>
              <div className="text-purple-200">Students Trained</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">
                7+
              </div>
              <div className="text-purple-200">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">
                4
              </div>
              <div className="text-purple-200">Days Training</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
