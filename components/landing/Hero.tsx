import Link from "next/link";

export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-cream via-white to-sky/5 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy tracking-tight">
            Capture thoughts. Stay organized.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-navy/70 max-w-2xl mx-auto">
            A beautiful, fast notes app with real-time sync, secure per-user data, and image attachments. Built with Next.js and Firebase.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="w-full sm:w-auto rounded-lg bg-navy px-8 py-3.5 text-white font-medium text-base hover:bg-sky active:bg-navy/90 hover-lift focus-ring transition-colors duration-200"
            >
              Start Writing
              <svg className="ml-2 inline-block w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="#features"
              className="w-full sm:w-auto rounded-lg border-2 border-sky bg-white px-8 py-3.5 text-navy font-medium text-base hover:bg-cream active:bg-cream/80 hover-lift focus-ring transition-colors duration-200"
            >
              See Features
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-sky/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "0s" }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-aqua/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-navy/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>
    </header>
  );
}