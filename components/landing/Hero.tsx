import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <header className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
      {/* Decorative shapes - behind content */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden hidden sm:block" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-aqua/25 rounded-full blur-3xl animate-float" style={{ animationDelay: "0s" }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-aqua/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center animate-fade-in-up">
          {/* Badge */}
          <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 mx-auto max-w-fit">
            <Sparkles className="w-4 h-4 text-navy" aria-hidden="true" />
            <span className="text-sm font-medium text-navy">New: Real-time sync</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl font-bold text-navy tracking-tight">
            Capture thoughts. Stay organized.
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-navy/70 max-w-2xl mx-auto">
            A beautiful, fast notes app with real-time sync, secure per-user data, and image attachments. Built with Next.js and Firebase.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="w-full sm:w-auto rounded-xl bg-navy px-8 py-3.5 text-white font-medium text-base hover:bg-sky active:bg-navy/90 hover-lift focus-ring transition-colors duration-200 flex items-center justify-center gap-2"
            >
              Start Writing
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <Link
              href="#features"
              className="w-full sm:w-auto rounded-xl bg-white/50 border border-white/80 px-8 py-3.5 text-navy font-medium text-base hover:bg-sky/10 hover:text-sky hover-lift focus-ring transition-colors duration-200"
            >
              See Features
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}