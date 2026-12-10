import Link from "next/link";
import { LogIn, FileText, Smartphone, ArrowRight } from "lucide-react";

const steps = [
  {
    number: 1,
    title: "Sign In",
    description: "Use your Google account or email to create a secure account in seconds.",
    icon: <LogIn className="w-5 h-5" aria-hidden="true" />,
  },
  {
    number: 2,
    title: "Create Notes",
    description: "Write, format, and attach images. Everything saves automatically as you type.",
    icon: <FileText className="w-5 h-5" aria-hidden="true" />,
  },
  {
    number: 3,
    title: "Access Anywhere",
    description: "Your notes sync instantly across all devices. Pick up where you left off.",
    icon: <Smartphone className="w-5 h-5" aria-hidden="true" />,
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-32" aria-labelledby="how-it-works-heading">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <h2 id="how-it-works-heading" className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
            Get started in three steps
          </h2>
          <p className="mt-4 text-lg text-navy/70">
            From sign-up to your first synced note in under a minute.
          </p>
        </header>
        <div className="relative">
          {/* Horizontal connecting line - lg and up, decorative */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-px bg-white/30" aria-hidden="true" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
            {steps.map((step, index) => (
              <article
                key={step.number}
                className="relative text-center animate-fade-in-up"
                style={{ animationDelay: `${200 + index * 150}ms` }}
              >
                <div className="mx-auto mb-6">
                  <div className="w-16 h-16 mx-auto rounded-full bg-navy text-white flex items-center justify-center text-2xl font-bold mb-4">
                    {step.number}
                  </div>
                </div>
                <div className="w-12 h-12 mx-auto rounded-xl bg-white/70 flex items-center justify-center mb-4">
                  <div className="text-navy">{step.icon}</div>
                </div>
                <h3 className="text-xl font-semibold text-navy mb-2">{step.title}</h3>
                <p className="text-navy/60 text-sm leading-relaxed mb-6">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-16 text-center animate-fade-in-up" style={{ animationDelay: "600ms" }}>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-xl bg-navy px-8 py-3.5 text-white font-medium text-base hover:bg-sky active:bg-navy/90 hover-lift focus-ring transition-colors duration-200"
          >
            Start Your First Note
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}