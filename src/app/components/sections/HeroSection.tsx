export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 text-white py-24 px-8">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Connecting People,<br />
          Building Events.
        </h1>
        <p className="text-xl md:text-2xl mb-12 text-blue-50 max-w-4xl mx-auto leading-relaxed">
          Your one-stop platform where event organizers meet verified volunteers and crew — fast, transparent, and simple
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-2xl transition-all transform hover:scale-105">
            Hire Volunteers
          </button>
          <button className="border-2 border-white text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105">
            Find Event Gigs
          </button>
        </div>
      </div>
    </section>
  );
}