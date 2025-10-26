import React from 'react';
import { Link } from 'react-router-dom';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="min-h-[400px] flex items-center">
          <div className="absolute inset-0">
            <svg className="absolute w-full h-full" viewBox="0 0 1440 600" preserveAspectRatio="none">
              <path
                fill="#3B82F6"
                fillOpacity="0.3"
                d="M0,192L48,202.7C96,213,192,235,288,229.3C384,224,480,192,576,181.3C672,171,768,181,864,197.3C960,213,1056,235,1152,229.3C1248,224,1344,192,1392,176L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
              />
            </svg>
          </div>

          <div className="absolute top-20 right-10 w-32 h-32 bg-blue-100 rounded-full opacity-50 blur-lg" />
          <div className="absolute bottom-40 left-20 w-24 h-24 bg-blue-200 rounded-full opacity-40 blur-lg" />
          <div className="relative z-4 w-full py-12 sm:py-16 lg:py-20">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Welcome to <span className="text-blue-600">TixHub</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Streamline your support tickets and manage customer requests efficiently. The all-in-one ticket management solution for modern teams.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/login">
                  <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 text-lg font-semibold">
                    Login
                  </button>
                </Link>
                <Link to="/signup">
                  <button className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition duration-300 text-lg font-semibold">
                    Get Started
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Easy Ticket Creation",
              description: "Create and manage support tickets with just a few clicks",
              icon: (
                <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              )
            },
            {
              title: "Real-time Updates",
              description: "Stay informed with instant notifications and status updates",
              icon: (
                <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              )
            },
            {
              title: "Analytics Dashboard",
              description: "Track performance and measure team productivity",
              icon: (
                <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              )
            }
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-blue-100 rounded-full -mr-8 -mt-8 opacity-50"></div>
              <div className="relative">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <footer className="border-t border-gray-200 py-8 mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-3xl font-bold mb-4 text-blue-600">TixHub</h4>
              <p className="text-gray-600">Simplifying ticket management for teams worldwide.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-600">
                <li><Link to="/login" className="hover:text-blue-600">Login</Link></li>
                <li><Link to="/signup" className="hover:text-blue-600">Sign Up</Link></li>
                <li><a href="#features" className="hover:text-blue-600">Features</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact Us</h4>
              <p className="text-gray-600">support@tixhub.com</p>
            </div>
          </div>
          <div className="text-center text-gray-600 mt-8">
            © {new Date().getFullYear()} TixHub. All rights reserved.
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;

