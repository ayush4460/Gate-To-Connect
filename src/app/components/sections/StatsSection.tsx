export default function Stats() {
  const stats = [
    { number: "5,000+", label: "Verified Volunteers" },
    { number: "1,500+", label: "Event Organizers" },
    { number: "1,200+", label: "Events Completed" },
    { number: "25+", label: "Active Cities" }
  ];

  return (
    <section className="bg-gradient-to-br from-blue-500 to-purple-600 text-white py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-sm mb-16 text-blue-100 uppercase tracking-widest font-medium">
          TRUSTED BY EVENT ORGANIZATIONS & COMMUNITIES
        </p>
        
        {/* Logo placeholders */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-8 mb-16">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="bg-white bg-opacity-10 rounded-xl h-20 backdrop-blur-sm"></div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-5xl md:text-6xl font-bold mb-3">
                {stat.number}
              </div>
              <div className="text-blue-100 text-lg">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}