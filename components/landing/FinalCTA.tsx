import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-navy text-white relative overflow-hidden" aria-labelledby="final-cta-heading">
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-sky/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "0s" }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-aqua/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="mx-auto max-w-3xl text-center animate-fade-in-up">
          <h2 id="final-cta-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Ready to organize your life?
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
            Join thousands of users who trust this app for their daily notes, ideas, and memories. Free to start, no credit card required.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="w-full sm:w-auto rounded-lg bg-white px-8 py-3.5 text-navy font-medium text-base hover:bg-cream active:bg-cream/90 hover-lift focus-ring transition-colors duration-200"
            >
              Start Writing Free
              <svg className="ml-2 inline-block w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}