export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-500 to-purple-600 text-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">GateToConnect</h3>
            <p className="text-blue-100 text-lg leading-relaxed max-w-md">
              A platform where event organizers meet verified volunteers — fast, transparent, and simple.
            </p>
          </div>
          <div className="md:text-right">
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-blue-100">
              <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Find Gigs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Post Event</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-400 pt-8 text-center text-blue-100">
          <p>© GateToConnect — All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}