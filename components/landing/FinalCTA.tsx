import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden" aria-labelledby="final-cta-heading">
      {/* Decorative blur circles - ONLY in FinalCTA */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden hidden sm:block" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-aqua/25 rounded-full blur-3xl animate-float" style={{ animationDelay: "0s" }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-3xl p-8 sm:p-12 lg:p-16 text-center animate-fade-in-up">
          <h2 id="final-cta-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Ready to organize your life?
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-navy/70 max-w-2xl mx-auto">
            Free and open source. Sign up and write your first note in seconds.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="w-full sm:w-auto rounded-xl bg-navy px-8 py-3.5 text-white font-medium text-base hover:bg-sky active:bg-navy/90 hover-lift focus-ring transition-colors duration-200 flex items-center justify-center gap-2"
            >
              Start Writing Free
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}