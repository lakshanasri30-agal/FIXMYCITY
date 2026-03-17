import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, Map, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import Navbar from '../components/common/Navbar';

const LandingPage = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <AlertTriangle className="h-8 w-8 text-brand-500" />,
      title: "Easy Reporting",
      description: "Quickly report civic issues like potholes, broken streetlights, or water leaks with just a few clicks."
    },
    {
      icon: <Map className="h-8 w-8 text-brand-500" />,
      title: "Location Tracking",
      description: "Pinpoint exact locations on the map so authorities know exactly where the problem is."
    },
    {
      icon: <Clock className="h-8 w-8 text-brand-500" />,
      title: "Real-time Updates",
      description: "Get notified when your complaint is assigned, in-progress, and fully resolved."
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-brand-500" />,
      title: "Direct Authority Action",
      description: "Connect directly with the responsible civic departments for faster resolution."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero Section */}
      <main className="flex-grow">
        <div className="relative overflow-hidden bg-brand-900 border-b border-brand-800">
          <div className="absolute inset-0 z-0 bg-brand-500 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(20, 184, 166, 0.4) 0%, transparent 50%)' }}></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20 pb-24 sm:pt-24 sm:pb-32 lg:pt-32 lg:pb-40 text-center">
            <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl max-w-4xl mx-auto">
              Make Your City a <span className="text-brand-400">Better Place</span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-brand-100">
              Fix My City connects citizens directly with civic authorities. Report issues, track progress, and contribute to the well-being of your community.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Link
                to="/register"
                className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-brand-900 bg-brand-400 hover:bg-brand-300 md:py-4 md:text-lg md:px-10 transition-colors shadow-lg shadow-brand-500/30 font-bold"
              >
                Report an Issue Now
              </Link>
              <Link
                to="/login"
                className="px-8 py-3 border-2 border-brand-400 text-base font-medium rounded-md text-brand-100 hover:bg-brand-800 md:py-4 md:text-lg md:px-10 transition-colors"
              >
                Log In
              </Link>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">Features</h2>
              <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                A Smarter Way to Fix the City
              </p>
            </div>

            <div className="mt-20">
              <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((feature, index) => (
                  <div key={index} className="pt-6 group">
                    <div className="flow-root bg-white rounded-xl px-6 pb-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100 min-h-full">
                      <div className="-mt-6">
                        <div>
                          <span className="inline-flex items-center justify-center p-3 bg-brand-50 rounded-xl shadow-sm border border-brand-100 group-hover:scale-110 transition-transform">
                            {feature.icon}
                          </span>
                        </div>
                        <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">{feature.title}</h3>
                        <p className="mt-5 text-base text-gray-500">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <p className="text-base text-gray-400">
              &copy; {new Date().getFullYear()} Fix My City Platform. All rights reserved.
            </p>
            <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-gray-500 text-sm">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-gray-500 text-sm">Terms of Service</a>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
