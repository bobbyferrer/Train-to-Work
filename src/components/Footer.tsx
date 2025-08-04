import React from "react";
import { Facebook, Phone, Mail, MapPin } from "lucide-react";
import { useScrollToSection } from "../hooks/useScrollToSection";

const Footer = () => {
  const scrollToSection = useScrollToSection();
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "about" },
    { name: "Services", id: "services" },
    { name: "Testimonials", id: "testimonials" },
    { name: "About the Mentor", id: "mentor" },
    { name: "Contact Us", id: "contact" },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-bold text-[#453b79] dark:text-purple-400 mb-4">
              Train to Work
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Empowering Filipinos with real-world digital skills to confidently
              land their dream jobs and succeed in online careers. Join hundreds
              who've transformed their lives through our comprehensive training
              programs.
            </p>

            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=100092869639838"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition-colors duration-300 transform hover:scale-110"
              >
                <Facebook size={20} />
              </a>
              <a
                href="tel:09556979570"
                className="bg-green-600 p-3 rounded-full hover:bg-green-700 transition-colors duration-300 transform hover:scale-110"
              >
                <Phone size={20} />
              </a>
              <a
                href="mailto:info@traintowork.ph"
                className="bg-red-600 p-3 rounded-full hover:bg-red-700 transition-colors duration-300 transform hover:scale-110"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-[#453b79] dark:hover:text-purple-400 transition-colors duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone
                  className="text-[#453b79] dark:text-purple-400 flex-shrink-0 mt-1"
                  size={18}
                />
                <div>
                  <p className="text-gray-300">09556979570</p>
                  <p className="text-gray-400 text-sm">Mon-Fri, 9 AM - 6 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="text-[#453b79] dark:text-purple-400 flex-shrink-0 mt-1"
                  size={18}
                />
                <div>
                  <p className="text-gray-300">Live Online Sessions</p>
                  <p className="text-gray-400 text-sm">Philippines</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="text-[#453b79] dark:text-purple-400 flex-shrink-0 mt-1"
                  size={18}
                />
                <div>
                  <p className="text-gray-300">infotraintowork@gmail.com</p>
                  <p className="text-gray-400 text-sm">24/7 support</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Training Programs Summary */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <h4 className="text-xl font-semibold mb-4 text-center">
            Our Training Programs
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 text-center">
            <div className="text-gray-300 text-sm">Virtual Assistant</div>
            <div className="text-gray-300 text-sm">Social Media Marketing</div>
            <div className="text-gray-300 text-sm">WordPress Design</div>
            <div className="text-gray-300 text-sm">Interview Prep</div>
            <div className="text-gray-300 text-sm">Profile Optimization</div>
            <div className="text-gray-300 text-sm">Productivity Tools</div>
            <div className="text-gray-300 text-sm">Figma Design</div>
            <div className="text-gray-300 text-sm">Career Guidance</div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} Train to Work. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <button className="text-gray-400 hover:text-white transition-colors duration-200">
              Privacy Policy
            </button>
            <button className="text-gray-400 hover:text-white transition-colors duration-200">
              Terms of Service
            </button>
            <button className="text-gray-400 hover:text-white transition-colors duration-200">
              Refund Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
