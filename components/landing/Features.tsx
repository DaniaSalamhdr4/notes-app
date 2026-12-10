import { Cloud, Lock, Image as ImageIcon, Zap } from "lucide-react";

const features = [
  {
    icon: <Cloud className="w-6 h-6" aria-hidden="true" />,
    title: "Real-time Sync",
    description: "Changes appear instantly across all your devices. Powered by Firestore real-time listeners.",
  },
  {
    icon: <Lock className="w-6 h-6" aria-hidden="true" />,
    title: "Secure & Private",
    description: "Your notes are encrypted and tied to your account. Only you can access your data.",
  },
  {
    icon: <ImageIcon className="w-6 h-6" aria-hidden="true" />,
    title: "Image Attachments",
    description: "Attach photos to any note. Images stored securely in Firebase Storage with 5MB limit.",
  },
  {
    icon: <Zap className="w-6 h-6" aria-hidden="true" />,
    title: "Lightning Fast",
    description: "Built on Next.js 16 with Turbopack. Instant page loads and optimistic UI updates.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-16 sm:py-24 lg:py-32" aria-labelledby="features-heading">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <h2 id="features-heading" className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
            Everything you need to stay organized
          </h2>
          <p className="mt-4 text-lg text-navy/70">
            Simple features that make a big difference in your daily workflow.
          </p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className="glass glass-hover rounded-3xl p-6 animate-fade-in-up"
              style={{ animationDelay: `${200 + index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-white/70 flex items-center justify-center mb-4">
                <div className="text-navy">{feature.icon}</div>
              </div>
              <h3 className="text-lg font-semibold text-navy mb-2">{feature.title}</h3>
              <p className="text-navy/60 text-sm leading-relaxed">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}