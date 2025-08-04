import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: "Sunshine Ferrer",
      role: "Virtual Assistant",
      company: "Remote Company",
      image:
        "https://scontent.fcrk1-4.fna.fbcdn.net/v/t39.30808-6/469329317_566321449523686_8647996170969602066_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeHijGlQv6M3cj3kwVuULotFlBUZUnL2pRmUFRlScvalGdHhW7Yuc6IUcqBMlQ0rjWdcvK1AvvB0rBIvr7FdDye_&_nc_ohc=J8xZkUD7GRAQ7kNvwFGSr5G&_nc_oc=AdlB-Fa15zvChwVRDSIynIBo0VSEOqaW8qqTpqHwGyJWl5wtnt0qXrV6kq5FoQXbUpY&_nc_zt=23&_nc_ht=scontent.fcrk1-4.fna&_nc_gid=agkadKRUw9elah82yGPnUQ&oh=00_AfWrGieEcQD04zzJ7ZycO9RdwO3uHi9IrWZQKgfWlA7NhQ&oe=6896378F",
      content:
        "Train to Work changed my life completely! I went from being unemployed to landing my dream job as a VA within 2 weeks of completing the program. Angel's training was comprehensive and practical.",
      rating: 5,
      salary: "₱70,000/month",
    },
    {
      name: "Jo-An Manluco",
      role: "Social Media Manager",
      company: "Digital Marketing Agency",
      image:
        "https://scontent.fcrk1-4.fna.fbcdn.net/v/t39.30808-6/346789916_131385886604969_2005450303144546060_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeHymLzBbX6wer2twQBOnxeJJvmWU9iNkZMm-ZZT2I2Rky_7HpHs1pCjCsWw93Exr1DjnwGGmWFV3r9zp1gRm5Rj&_nc_ohc=Dxrx-BPqe8MQ7kNvwHLrles&_nc_oc=Adnl3zk9Y8aAlFWhH5LixOPj68WjzoWduls4yI4Vy71-QVK2w1kRUv5mUOax1LbYyWs&_nc_zt=23&_nc_ht=scontent.fcrk1-4.fna&_nc_gid=8H2fTdjBOarsNmWpMks0rg&oh=00_AfWufNII8-qM4E7_CdiCYxVjBnmR35vzttehkUn-gxokYw&oe=68961772",
      content:
        "The social media marketing training gave me the confidence to start my own freelancing career. I now manage multiple clients and earn more than I ever did in my previous corporate job.",
      rating: 5,
      salary: "₱50,000/month",
    },
    {
      name: "RG Ranada",
      role: "WordPress Developer",
      company: "Freelancer",
      image:
        "https://scontent.fcrk1-3.fna.fbcdn.net/v/t39.30808-6/449032951_1937388180039592_8233449456252022251_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeFRUM19FaxLEVnTYtAHMecoLlU-i6TlznUuVT6LpOXOdcr1NvPp8O0M5GNejlbBuC1bDjdmYnshLpdCkZW-n2JL&_nc_ohc=7sc9M1uvdVkQ7kNvwGEBlCA&_nc_oc=AdkDzYcMvjLXflOeeinhmCB-b43VrmcCeDMh202Ph3s-MIbkkWG55zccofKNpEfZfoM&_nc_zt=23&_nc_ht=scontent.fcrk1-3.fna&_nc_gid=PZLW9T0dsKth_1sr9ZjyRQ&oh=00_AfVBz0XNb4d_1u_4IYbKwEd-pymv5G68jePpbrKa3Q29YA&oe=68962DF7",
      content:
        "I had zero web design experience before Train to Work. Now I'm building websites for international clients and earning in USD. The 4-day intensive program was worth every minute!",
      rating: 5,
      salary: "$1,200/month",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section
      id="testimonials"
      className="py-20 bg-gradient-to-br from-[#453b79] to-purple-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Success Stories
          </h2>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Hear from our graduates who transformed their careers and are now
            thriving in the digital economy.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Testimonial Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
            <Quote
              className="absolute top-6 right-6 text-purple-200 dark:text-purple-300"
              size={48}
            />

            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <img
                  src={testimonials[currentSlide].image}
                  alt={testimonials[currentSlide].name}
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-purple-200"
                />
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-4">
                  {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="text-yellow-400 fill-current"
                      size={20}
                    />
                  ))}
                </div>

                <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-6 leading-relaxed italic">
                  "{testimonials[currentSlide].content}"
                </p>

                <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                    {testimonials[currentSlide].name}
                  </h4>
                  <p className="text-[#453b79] dark:text-purple-400 font-semibold">
                    {testimonials[currentSlide].role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {testimonials[currentSlide].company}
                  </p>
                  <div className="mt-2 inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm font-medium">
                    Now earning: {testimonials[currentSlide].salary}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 dark:bg-gray-800/90 p-3 rounded-full shadow-lg hover:bg-white dark:hover:bg-gray-700 transition-colors duration-200"
          >
            <ChevronLeft
              className="text-[#453b79] dark:text-purple-400"
              size={24}
            />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 dark:bg-gray-800/90 p-3 rounded-full shadow-lg hover:bg-white dark:hover:bg-gray-700 transition-colors duration-200"
          >
            <ChevronRight
              className="text-[#453b79] dark:text-purple-400"
              size={24}
            />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentSlide
                    ? "bg-white"
                    : "bg-white/50 hover:bg-white/75"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
