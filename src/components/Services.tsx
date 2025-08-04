import React from "react";
import {
  UserCheck,
  Share2,
  Globe,
  MessageSquare,
  User,
  CheckSquare,
  Figma,
  BookOpen,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: UserCheck,
      title: "Virtual Assistant (VA) Training",
      description:
        "Master the essential skills of virtual assistance, from client communication to task management and administrative support.",
      features: [
        "Client Management",
        "Email Handling",
        "Calendar Management",
        "Data Entry",
      ],
    },
    {
      icon: Share2,
      title: "Social Media Marketing",
      description:
        "Learn to create engaging content, manage social media accounts, and develop effective marketing strategies.",
      features: [
        "Content Creation",
        "Engagement Strategies",
        "Analytics",
        "Campaign Management",
      ],
    },
    {
      icon: Globe,
      title: "WordPress Web Design",
      description:
        "Build professional websites using WordPress, from basic setup to advanced customization and optimization.",
      features: [
        "Theme Customization",
        "Plugin Integration",
        "Responsive Design",
      ],
    },
    {
      icon: MessageSquare,
      title: "Interview Preparation",
      description:
        "Gain confidence in job interviews with mock sessions, question practice, and professional presentation skills.",
      features: [
        "Mock Interviews",
        "Question Bank",
        "Body Language",
        "Communication Skills",
      ],
    },
    {
      icon: User,
      title: "Online Profile Optimization",
      description:
        "Optimize your profiles on platforms like OnlineJobs.ph to attract potential employers and stand out from the competition.",
      features: [
        "Profile Writing",
        "Portfolio Setup",
        "Skills Highlighting",
        "Client Attraction",
      ],
    },
    {
      icon: CheckSquare,
      title: "Productivity Tools",
      description:
        "Master essential tools like ClickUp, Trello, and Google Sheets to boost your productivity and project management skills.",
      features: [
        "ClickUp Mastery",
        "Trello Boards",
        "Google Sheets",
        "Task Management",
      ],
    },
    {
      icon: Figma,
      title: "Figma Design for Beginners",
      description:
        "Learn the basics of Figma to create stunning designs, prototypes, and collaborate with teams effectively.",
      features: [
        "Design Basics",
        "Prototyping",
        "Team Collaboration",
        "Component Creation",
      ],
    },
    {
      icon: BookOpen,
      title: "Comprehensive Learning",
      description:
        "Get access to all our training materials, resources, and ongoing support to ensure your success.",
      features: [
        "Training Materials",
        "Resource Library",
        "Ongoing Support",
        "Career Guidance",
      ],
    },
  ];

  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Our Training Programs
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive digital skills training designed to get you hired and
            help you excel in your online career.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="group bg-gray-50 dark:bg-gray-900 p-6 rounded-xl hover:bg-white dark:hover:bg-gray-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-gradient-to-br from-[#453b79] to-purple-600 p-3 rounded-full w-fit mb-4 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="text-white" size={24} />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm text-gray-500 dark:text-gray-400"
                    >
                      <div className="w-1.5 h-1.5 bg-[#453b79] dark:bg-purple-400 rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-[#453b79] to-purple-600 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Start Your Digital Career?
            </h3>
            <p className="text-purple-100 mb-8 text-lg">
              Join our next training cohort and transform your career in just 4
              days.
            </p>
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-white text-[#453b79] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105"
            >
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
