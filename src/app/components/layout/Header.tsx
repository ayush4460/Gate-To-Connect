'use client';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-white text-2xl font-bold tracking-tight">
          GateToConnect
        </div>
        <nav className="hidden md:flex gap-8 items-center text-white">
          <a href="#browse" className="hover:text-blue-100 transition-colors font-medium">
            Browse Jobs
          </a>
          <a href="#post" className="hover:text-blue-100 transition-colors font-medium">
            Post a Job
          </a>
          <a href="#login" className="hover:text-blue-100 transition-colors font-medium">
            Login
          </a>
          <button className="bg-white text-blue-600 px-6 py-2.5 rounded-full font-semibold hover:bg-blue-50 transition-all shadow-md hover:shadow-lg transform hover:scale-105">
            Sign Up
          </button>
        </nav>
      </div>
    </header>
  );
}