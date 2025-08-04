import React from "react";
import {
  Award,
  Users,
  BookOpen,
  Briefcase,
  Star,
  GraduationCap,
} from "lucide-react";

const AboutMentor = () => {
  const achievements = [
    {
      icon: Award,
      title: "Licensed TESDA Trainer",
      description:
        "Certified professional trainer with official TESDA accreditation",
    },
    {
      icon: Users,
      title: "2000+ Students Trained",
      description:
        "Successfully mentored hundreds of Filipinos into remote work",
    },
    {
      icon: BookOpen,
      title: "ESL Teacher",
      description: "Experienced English as Second Language instructor",
    },
    {
      icon: Briefcase,
      title: "Professional VA",
      description: "Active virtual assistant with years of industry experience",
    },
  ];

  return (
    <section id="mentor" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Meet Your Mentor
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Learn from an industry expert who has successfully helped hundreds
            of Filipinos break into remote work and digital careers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Mentor Image and Basic Info */}
          <div className="text-center lg:text-left">
            <div className="relative inline-block mb-8">
              <img
                src="https://scontent.fcrk1-3.fna.fbcdn.net/v/t39.30808-6/525962426_2388769068185186_3375167656368964102_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeHGICYuFm2RRvsk6DBsmz9xpU6w5_eEqoelTrDn94Sqh8dr5UQNQLt1JFMuvPD5vW8obnyIGa55NrJeAtANcmKg&_nc_ohc=x36VS6KdAD4Q7kNvwGzccUT&_nc_oc=AdnRnAsoH6XJArkHPjsDWs_XYJCIEu0RGCL7gFYNbODa4xz6KAmd065j2amqgHbI2Zo&_nc_zt=23&_nc_ht=scontent.fcrk1-3.fna&_nc_gid=2c9J7UJQQxD9D1DfQUh1aw&oh=00_AfQUAeo83Lo26nVwr4OWqotBeFiE6mU0FpREYlm7MfWiww&oe=68922335"
                alt="Angelic Victorio"
                className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-2xl border-8 border-white dark:border-gray-800"
              />
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-[#453b79] to-purple-600 p-4 rounded-full">
                <GraduationCap className="text-white" size={32} />
              </div>
            </div>

            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Angel Victorio
            </h3>
            <p className="text-xl text-[#453b79] dark:text-purple-400 font-semibold mb-4">
              Licensed TESDA Trainer & Digital Career Mentor
            </p>

            <div className="flex justify-center lg:justify-start items-center gap-2 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="text-yellow-400 fill-current"
                  size={20}
                />
              ))}
              <span className="text-gray-600 dark:text-gray-400 ml-2">
                5.0 (200+ reviews)
              </span>
            </div>
          </div>

          {/* Mentor Details */}
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
              <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                About Angel
              </h4>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Angel Victorio is a licensed TESDA trainer with over 7 years of
                experience in digital skills training and career development. As
                a mentor, ESL teacher, and professional virtual assistant, she
                brings a unique combination of theoretical knowledge and
                practical industry experience.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Her passion lies in helping Filipinos break into remote work and
                succeed in the global digital economy. Through her comprehensive
                training programs, she has successfully guided hundreds of
                students to secure their dream jobs and launch successful
                freelancing careers.
              </p>

              <div className="bg-gradient-to-r from-[#453b79]/10 to-purple-600/10 dark:from-purple-400/10 dark:to-purple-600/10 p-4 rounded-lg">
                <p className="text-[#453b79] dark:text-purple-400 font-semibold text-center italic">
                  "My mission is to empower every Filipino with the digital
                  skills they need to thrive in today's remote work economy."
                </p>
              </div>
            </div>

            {/* Achievements Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <div
                    key={index}
                    className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="bg-gradient-to-br from-[#453b79] to-purple-600 p-3 rounded-full w-fit mb-4">
                      <IconComponent className="text-white" size={24} />
                    </div>
                    <h5 className="font-semibold text-gray-900 dark:text-white mb-2">
                      {achievement.title}
                    </h5>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {achievement.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mt-16">
          <h4 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Professional Journey
          </h4>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#453b79] to-purple-600"></div>

              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div className="w-5/12 text-right pr-8">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                      <h5 className="font-bold text-gray-900 dark:text-white mb-2">
                        2017 - Present
                      </h5>
                      <h6 className="text-[#453b79] dark:text-purple-400 font-semibold mb-2">
                        Licensed TESDA Trainer
                      </h6>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        Leading digital skills training programs
                      </p>
                    </div>
                  </div>
                  <div className="w-2/12 flex justify-center">
                    <div className="w-4 h-4 bg-[#453b79] rounded-full border-4 border-white dark:border-gray-900"></div>
                  </div>
                  <div className="w-5/12"></div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="w-5/12"></div>
                  <div className="w-2/12 flex justify-center">
                    <div className="w-4 h-4 bg-purple-600 rounded-full border-4 border-white dark:border-gray-900"></div>
                  </div>
                  <div className="w-5/12 pl-8">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                      <h5 className="font-bold text-gray-900 dark:text-white mb-2">
                        2021 - Present
                      </h5>
                      <h6 className="text-[#453b79] dark:text-purple-400 font-semibold mb-2">
                        Professional Virtual Assistant
                      </h6>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        Providing VA services to international clients
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="w-5/12 text-right pr-8">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                      <h5 className="font-bold text-gray-900 dark:text-white mb-2">
                        2025 - Present
                      </h5>
                      <h6 className="text-[#453b79] dark:text-purple-400 font-semibold mb-2">
                        Train to Work Founder
                      </h6>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        Helping Filipinos succeed in digital careers
                      </p>
                    </div>
                  </div>
                  <div className="w-2/12 flex justify-center">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full border-4 border-white dark:border-gray-900"></div>
                  </div>
                  <div className="w-5/12"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMentor;
