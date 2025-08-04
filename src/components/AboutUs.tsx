import React from 'react';
import { Target, Clock, Users, Monitor } from 'lucide-react';

const AboutUs = () => {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About Train to Work
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We help Filipinos gain real-world digital skills so they can confidently 
            land their dream jobs and succeed in online careers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Our Mission
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              We bridge the gap between traditional education and the digital economy. 
              Our comprehensive training programs are designed to equip you with the 
              practical skills that today's employers demand.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Whether you're looking to become a virtual assistant, social media manager, 
              or web designer, we provide the knowledge and confidence you need to succeed 
              in the competitive online job market.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Target className="text-[#453b79] dark:text-purple-400 mb-4" size={32} />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Goal-Oriented</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Focused training that leads to real job opportunities
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Users className="text-[#453b79] dark:text-purple-400 mb-4" size={32} />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Community</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Join a supportive network of successful professionals
              </p>
            </div>
          </div>
        </div>

        {/* Training Format */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Training Format & Duration
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="bg-[#453b79] dark:bg-purple-600 p-3 rounded-full">
                <Monitor className="text-white" size={24} />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Live Online Training
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  All training programs are conducted live online with interactive sessions. 
                  We also offer face-to-face training upon client request, depending on site availability.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-[#453b79] dark:bg-purple-600 p-3 rounded-full">
                <Clock className="text-white" size={24} />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Intensive 4-Day Program
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  <strong>Duration:</strong> 4 days<br />
                  <strong>Daily Sessions:</strong> 3 hours per day<br />
                  <strong>Total Hours:</strong> 12 hours of comprehensive training
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;