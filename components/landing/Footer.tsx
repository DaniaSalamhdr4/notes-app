import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-sky/20 py-12 sm:py-16" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-navy mb-4">Notes App</h3>
            <p className="text-navy/60 text-sm leading-relaxed max-w-xs">
              A beautiful, fast notes app built with Next.js and Firebase. Real-time sync, secure per-user data, and image attachments.
            </p>
          </div>
          <nav aria-label="Product links">
            <h4 className="font-semibold text-navy mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/login" className="text-navy/70 hover:text-navy transition-colors">Sign In</Link></li>
              <li><Link href="#features" className="text-navy/70 hover:text-navy transition-colors">Features</Link></li>
              <li><Link href="#features" className="text-navy/70 hover:text-navy transition-colors">Pricing</Link></li>
              <li><Link href="#" className="text-navy/70 hover:text-navy transition-colors">Changelog</Link></li>
            </ul>
          </nav>
          <nav aria-label="Legal links">
            <h4 className="font-semibold text-navy mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-navy/70 hover:text-navy transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-navy/70 hover:text-navy transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-navy/70 hover:text-navy transition-colors">Cookie Policy</Link></li>
            </ul>
          </nav>
        </div>
        <div className="pt-8 border-t border-sky/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-navy/50">
            &copy; 2026 Notes App. Built with Next.js + Firebase.
          </p>
          <div className="flex items-center gap-6">
            <Link href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-navy/50 hover:text-navy transition-colors" aria-label="GitHub">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
            </Link>
            <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-navy/50 hover:text-navy transition-colors" aria-label="Twitter">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}