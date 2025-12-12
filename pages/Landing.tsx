import React from 'react';
import { UserProfile } from '../types';
import { ArrowRight, Check, Users } from 'lucide-react';

interface LandingProps {
  onLogin: (profile: UserProfile) => void;
}

const Landing: React.FC<LandingProps> = ({ onLogin }) => {
  const handleDemoLogin = () => {
    // Simulate a user login (in real app, this would be Firebase Auth)
    const mockUser: UserProfile = {
      name: "Alex Taylor",
      email: "alex.t@example.com",
      isVerified: true, 
      disabilityType: "Mobility Impairment",
      skills: ["Python", "Data Analysis", "Communication", "React"],
      location: "New York, NY",
      targetSalary: "$80,000",
      experience: [
        { role: "Junior Analyst", company: "DataCorp", duration: "2021-2023", details: "Analyzed accessible data sets." }
      ],
      education: [
         { degree: "B.S. Computer Science", school: "State University", year: "2021" }
      ]
    };
    onLogin(mockUser);
  };

  return (
    <div className="bg-beige-50 dark:bg-navy-950 transition-colors duration-200">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-beige-50 dark:bg-navy-950 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 transition-colors duration-200">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-navy-900 dark:text-white sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Unlock your potential with</span>{' '}
                  <span className="block text-navy-700 dark:text-navy-200 xl:inline">Oppurt-UNITY</span>
                </h1>
                <p className="mt-3 text-base text-navy-600 dark:text-navy-300 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  An AI-powered platform bridging the gap for specially-abled talent. Get personalized job matches and smart resume tools.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <button
                      onClick={handleDemoLogin}
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-navy-900 hover:bg-navy-800 dark:bg-navy-700 dark:hover:bg-navy-600 md:py-4 md:text-lg md:px-10 transition-colors"
                    >
                      Get Started <ArrowRight className="ml-2 w-5 h-5" />
                    </button>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <button className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-navy-800 bg-beige-200 hover:bg-beige-300 dark:text-white dark:bg-navy-800 dark:hover:bg-navy-700 md:py-4 md:text-lg md:px-10 transition-colors">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img
            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full opacity-80 dark:opacity-60 transition-opacity"
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80"
            alt="Inclusive workspace"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-white dark:bg-navy-900 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base text-navy-600 dark:text-navy-400 font-bold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
              Empowering your career journey
            </p>
          </div>

          <div className="mt-10">
            <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10 max-w-4xl mx-auto">
              <div className="flex flex-col items-center p-6 bg-beige-50 dark:bg-navy-800 rounded-xl transition-colors duration-200">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-navy-800 dark:bg-navy-600 text-white">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-medium text-navy-900 dark:text-white">AI Job Matching</h3>
                <p className="mt-2 text-base text-navy-600 dark:text-navy-300 text-center">
                  Our algorithm matches you with inclusive employers based on your specific skills, location, and needs.
                </p>
              </div>

              <div className="flex flex-col items-center p-6 bg-beige-50 dark:bg-navy-800 rounded-xl transition-colors duration-200">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-navy-800 dark:bg-navy-600 text-white">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-medium text-navy-900 dark:text-white">Smart Resume Builder</h3>
                <p className="mt-2 text-base text-navy-600 dark:text-navy-300 text-center">
                  Generate professional resumes tailored to job descriptions instantly using Gemini AI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;