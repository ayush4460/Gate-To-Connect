export default function CTASection() {
  return (
    <section className="bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 text-white py-32 px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Staff Your Next Event?
        </h2>
        <p className="text-xl md:text-2xl mb-12 text-blue-50">
          Join thousands of organizers and volunteers connecting on GateToConnect
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="bg-white text-blue-600 px-10 py-4 rounded-full text-lg font-semibold hover:bg-blue-50 transition-all shadow-2xl transform hover:scale-105">
            Get Started
          </button>
          <button className="border-2 border-white text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}