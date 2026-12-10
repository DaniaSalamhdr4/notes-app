import Link from "next/link";
import { GitFork } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative py-12 sm:py-16" role="contentinfo">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-navy mb-2">Notes App</h3>
            <p className="text-navy/60 text-sm leading-relaxed max-w-xs md:max-w-none">
              A beautiful, fast notes app built with Next.js and Firebase. Real-time sync, secure per-user data, and image attachments.
            </p>
          </div>
          <nav aria-label="Footer links" className="flex flex-wrap items-center justify-center md:justify-end gap-4 md:gap-6 text-sm">
            <Link href="/login" className="text-navy/70 hover:text-navy transition-colors">Sign In</Link>
            <Link href="#features" className="text-navy/70 hover:text-navy transition-colors">Features</Link>
            <Link
              href="https://github.com/DaniaSalamhdr4/notes-app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy/50 hover:text-navy transition-colors"
              aria-label="GitHub"
            >
              <GitFork className="w-5 h-5" aria-hidden="true" />
            </Link>
          </nav>
        </div>
        <div className="mt-12 pt-8 border-t border-white/60 text-center">
          <p className="text-sm text-navy/60">© 2026 Notes App. Built with Next.js + Firebase.</p>
        </div>
      </div>
    </footer>
  );
}