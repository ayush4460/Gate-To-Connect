"use client";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            <div className="flex items-center justify-center text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              <img 
          src="/images/logos/logo_gc.png" 
          alt="GateToConnect Logo" 
          className="h-10 w-8 object-cover"
        />

              GateToConnect
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#browse" className="text-gray-700 hover:text-indigo-600 transition-colors">
                Browse Jobs
              </a>
              <a href="#post" className="text-gray-700 hover:text-indigo-600 transition-colors">
                Post a Job
              </a>
              <button className="px-4 py-2 border-2 border-indigo-600 text-indigo-600 rounded-full hover:bg-indigo-50 transition-all font-semibold">
                Login
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-all font-semibold">
                Sign Up
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
     <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
        <div className="absolute inset-0" style={{ backgroundImage: 'url(/images/background_image.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'blur(4px)' }}></div>
        
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="space-y-5 bg-black/30 backdrop-blur-sm rounded-3xl p-12">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Connecting People,
              <br />
              <span className="text-white">Building Events.</span>
            </h1>

            <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto leading-relaxed mt-3">
              Your one-stop platform where event organizers meet verified volunteers and crew — fast, transparent, and simple
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <button className="px-8 py-4 bg-white text-indigo-600 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all text-lg">
                Hire Volunteers
              </button>
              <button className="px-8 py-4 border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all text-lg">
                Find Event Gigs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Post Your Event
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Organizers create an event post with details like role, pay, and location.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Apply or Hire
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Volunteers browse available gigs and organizers shortlist & confirm hires
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Connect & Get Paid
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Work together smoothly — payments and reviews handled securely
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-purple-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-indigo-200 uppercase tracking-wider text-sm font-semibold">
              TRUSTED BY EVENT ORGANIZATIONS & COMMUNITIES
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">5,000+</div>
              <p className="text-indigo-200">Verified Volunteers</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">1,500+</div>
              <p className="text-indigo-200">Event Organizers</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">1,200+</div>
              <p className="text-indigo-200">Events Completed</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">25+</div>
              <p className="text-indigo-200">Active Cities</p>
            </div>
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Explore Opportunities
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find roles that match your time, interest, and location.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Music Festival Staff", location: "Austin, TX", pay: "$30/hour", category: "ENTERTAINMENT" },
              { title: "Business Expo Helper", location: "New York, NY", pay: "$32/hour", category: "CORPORATE" },
              { title: "Street Food Festival Assistant", location: "Portland, OR", pay: "$22/hour", category: "FOOD & BEVERAGE" }
            ].map((opp, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100">
                <div className="h-48 bg-gradient-to-br from-indigo-400 to-purple-500"></div>
                <div className="p-6">
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                    {opp.category}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-3 mb-3">{opp.title}</h3>
                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div>📍 {opp.location}</div>
                    <div>💰 {opp.pay}</div>
                  </div>
                  <button className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg transition-all">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-indigo-600 via-purple-600 to-purple-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Staff Your Next Event?
          </h2>
          <p className="text-xl text-indigo-100 mb-10 leading-relaxed">
            Join thousands of organizers and volunteers connecting on GateToConnect
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-indigo-600 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all text-lg">
              Get Started
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all text-lg">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-indigo-600 via-purple-600 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">GateToConnect</h3>
              <p className="text-indigo-100 text-sm">
                A platform where event organizers meet verified volunteers
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-indigo-100">
                <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Find Gigs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Post Event</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-indigo-100">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-indigo-100 text-sm">
                <li>support@gatetoconnect.com</li>
                <li>1-800-VOLUNTEER</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-indigo-400/30 pt-8 text-center">
            <p className="text-indigo-100 text-sm">
              © GateToConnect — All rights reserved. 2025
              <br />
              {/* <h1 className="text-2xl md:text-2xl font-bold text-red leading-tight">Founder:HIMANK SHARMA</h1> */}
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}