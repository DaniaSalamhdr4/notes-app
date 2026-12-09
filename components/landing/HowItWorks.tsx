import Link from "next/link";

const steps = [
  {
    number: 1,
    title: "Sign In",
    description: "Use your Google account or email to create a secure account in seconds.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
  },
  {
    number: 2,
    title: "Create Notes",
    description: "Write, format, and attach images. Everything saves automatically as you type.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 00-2 2v3a2 2 0 01-2 2H8a2 2 0 01-2-2V7a2 2 0 012-2h1a1 1 0 011-1h3a1 1 0 001-1V4z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" />
      </svg>
    ),
  },
  {
    number: 3,
    title: "Access Anywhere",
    description: "Your notes sync instantly across all devices. Pick up where you left off.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-cream/50" aria-labelledby="how-it-works-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <h2 id="how-it-works-heading" className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
            Get started in three steps
          </h2>
          <p className="mt-4 text-lg text-navy/70">
            From sign-up to your first synced note in under a minute.
          </p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <article
              key={step.number}
              className="relative text-center animate-fade-in-up"
              style={{ animationDelay: `${200 + index * 150}ms` }}
            >
              <div className="mx-auto mb-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-navy text-white flex items-center justify-center text-2xl font-bold mb-4 relative">
                  {step.number}
                  <div className="absolute -inset-1 rounded-full border-2 border-navy/20 animate-float" style={{ animationDelay: `${index * 0.5}s` }} aria-hidden="true" />
                </div>
                <div className="w-full max-w-xs mx-auto h-px bg-sky/30 hidden md:block" aria-hidden="true" />
              </div>
              <div className="w-12 h-12 mx-auto rounded-xl bg-sky/10 text-sky flex items-center justify-center mb-4">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold text-navy mb-2">{step.title}</h3>
              <p className="text-navy/60 text-sm leading-relaxed mb-6">{step.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-16 text-center animate-fade-in-up" style={{ animationDelay: "600ms" }}>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-8 py-3.5 text-white font-medium text-base hover:bg-sky active:bg-navy/90 hover-lift focus-ring transition-colors duration-200"
          >
            Start Your First Note
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}