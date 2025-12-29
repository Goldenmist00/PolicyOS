export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Standardize Your Insurance Data?</h2>
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          Join hundreds of insurance companies using our platform to simplify data management
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1">
            Start for Free
          </button>
          <button className="px-8 py-4 border-2 border-white text-white rounded-full font-semibold text-lg hover:bg-white/10 transition-all duration-200">
            Schedule Demo
          </button>
        </div>
      </div>
    </section>
  )
}
