import Image from 'next/image';

export default function Opportunities() {
  const opportunities = [
    {
      category: "COMMUNITY SERVICE",
      title: "Food Bank Volunteer",
      location: "San Francisco, CA • 3 hours",
      pay: "$20/hour",
      image: "/food-bank.jpg",
      bgColor: "from-blue-100 to-purple-100"
    },
    {
      category: "FUNDRAISING",
      title: "Charity Run Coordinator",
      location: "Los Angeles, CA • 5 hours",
      pay: "$28/hour",
      image: "/charity-run.jpg",
      bgColor: "from-purple-100 to-pink-100"
    },
    {
      category: "ENTERTAINMENT",
      title: "Music Festival Staff",
      location: "Austin, TX • 8 hours",
      pay: "$30/hour",
      image: "/music-fest.jpg",
      bgColor: "from-blue-100 to-cyan-100"
    }
  ];

  return (
    <section className="py-24 px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-4">
          Explore Opportunities
        </h2>
        <p className="text-center text-gray-600 text-xl mb-16">
          Find roles that match your time, interest, and location.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {opportunities.map((opp, index) => (
            <div 
              key={index} 
              className={`bg-gradient-to-br ${opp.bgColor} rounded-3xl p-8 relative overflow-hidden hover:shadow-2xl transition-shadow`}
            >
              <div className="text-sm text-gray-600 font-medium mb-4 tracking-wide">
                {opp.category}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {opp.title}
              </h3>
              <p className="text-gray-700 mb-2 text-lg">
                {opp.location}
              </p>
              <p className="text-gray-900 font-bold text-lg mb-8">
                {opp.pay}
              </p>
              <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                Apply Now
              </button>
              
              {/* Image placeholder */}
              <div className="absolute bottom-4 right-4 w-32 h-32 bg-white bg-opacity-30 rounded-2xl"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}