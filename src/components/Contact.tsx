import React, { useState, useEffect } from "react";
import {
  Phone,
  Facebook,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    emailjs.init("IpqUQds_BkMWT8-2f");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const serviceId = "service_traintowork";
      const templateId = "template_traintowork";
      const publicKey = "IpqUQds_BkMWT8-2f";

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        service: formData.service,
        message: formData.message,
        to_email: "infotraintowork@gmail.com",
      };

      await emailjs.send(serviceId, templateId, templateParams, { publicKey });

      setIsSubmitted(true);

      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
      }, 5000);
    } catch (error) {
      console.error("EmailJS error:", error);
      setError(
        "Failed to send message. Please try again or contact us directly."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Get Started Today
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Ready to transform your career? Contact us to learn more about our
            training programs and take the first step towards your digital
            future.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 bg-gray-50 dark:bg-gray-900 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300">
                <div className="bg-[#453b79] dark:bg-purple-600 p-3 rounded-full flex-shrink-0">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Phone
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    09556979570
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Available Mon-Fri, 9 AM - 6 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-gray-50 dark:bg-gray-900 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300">
                <div className="bg-[#453b79] dark:bg-purple-600 p-3 rounded-full flex-shrink-0">
                  <Facebook className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Facebook
                  </h4>
                  <a
                    href="https://www.facebook.com/profile.php?id=100092869639838"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#453b79] dark:text-purple-400 hover:underline break-all"
                  >
                    Train to Work Facebook Page
                  </a>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Follow us for updates and tips
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-gray-50 dark:bg-gray-900 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300">
                <div className="bg-[#453b79] dark:bg-purple-600 p-3 rounded-full flex-shrink-0">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Training Location
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Live Online Sessions
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Face-to-face available upon request
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-gray-50 dark:bg-gray-900 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300">
                <div className="bg-[#453b79] dark:bg-purple-600 p-3 rounded-full flex-shrink-0">
                  <Clock className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Training Schedule
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    4 days, 3 hours per day
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Flexible scheduling available
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-gradient-to-br from-[#453b79] to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-3xl font-bold mb-6">Ready to Start?</h3>

              {isSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle
                    className="mx-auto mb-4 text-green-400"
                    size={64}
                  />
                  <h4 className="text-2xl font-bold mb-2">Thank You!</h4>
                  <p className="text-purple-100">
                    Your message has been sent successfully! We'll contact you
                    within 24 hours.
                  </p>
                </div>
              ) : error ? (
                <div className="text-center py-8">
                  <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-6 mb-6">
                    <p className="text-red-200 mb-4">{error}</p>
                    <button
                      onClick={() => setError("")}
                      className="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors duration-200"
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium mb-2"
                    >
                      Interested Service *
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                    >
                      <option value="" className="text-gray-900">
                        Select a service
                      </option>
                      <option value="va" className="text-gray-900">
                        Virtual Assistant Training
                      </option>
                      <option value="social-media" className="text-gray-900">
                        Social Media Marketing
                      </option>
                      <option value="wordpress" className="text-gray-900">
                        WordPress Web Design
                      </option>
                      <option value="interview" className="text-gray-900">
                        Interview Preparation
                      </option>
                      <option value="profile" className="text-gray-900">
                        Online Profile Optimization
                      </option>
                      <option value="tools" className="text-gray-900">
                        Productivity Tools
                      </option>
                      <option value="figma" className="text-gray-900">
                        Figma Design
                      </option>
                      <option value="all" className="text-gray-900">
                        All Services
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                      placeholder="Tell us about your goals and any questions you have..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-white text-[#453b79] px-6 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center gap-2 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#453b79]"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
