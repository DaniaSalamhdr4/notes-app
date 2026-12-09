export default function Mockup() {
  const fakeNotes = [
    { id: 1, title: "Meeting Notes", content: "Q4 planning discussion\n• Budget review\n• Team hiring\n• Launch timeline", tag: "Work", rotate: "sm:-rotate-2", delay: "0s" },
    { id: 2, title: "Project Ideas", content: "Side project brainstorming\n• Note-taking app\n• Habit tracker\n• Recipe organizer", tag: "Personal", rotate: "sm:rotate-1", delay: "0.5s" },
    { id: 3, title: "Shopping List", content: "Groceries for the week\n☐ Milk & eggs\n☐ Fresh vegetables\n☐ Coffee beans", tag: "Life", rotate: "sm:-rotate-1", delay: "1s" },
  ];

  return (
    <section id="mockup" className="relative py-16 sm:py-24 lg:py-32 overflow-hidden" aria-label="App preview">
      {/* Decorative floating cards */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden sm:block" aria-hidden="true">
        <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-white/40 border border-white/60 rounded-2xl animate-float" style={{ animationDelay: "0.5s" }} />
        <div className="absolute -top-8 -right-8 w-56 h-56 bg-white/40 border border-white/60 rounded-2xl animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-lg mx-auto">
          {/* Glass window frame */}
          <div className="glass rounded-3xl p-6 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            {/* Window dots */}
            <div className="flex items-center gap-1.5 mb-5">
              <div className="w-3 h-3 rounded-full bg-white/70 border border-white/80" aria-hidden="true" />
              <div className="w-3 h-3 rounded-full bg-white/70 border border-white/80" aria-hidden="true" />
              <div className="w-3 h-3 rounded-full bg-white/70 border border-white/80" aria-hidden="true" />
            </div>

            {/* Fake note cards */}
            <div className="space-y-3">
              {fakeNotes.map((note) => (
                <div
                  key={note.id}
                  className={`group ${note.rotate}`}
                  style={{ animationDelay: note.delay }}
                >
                  <div className="bg-white/70 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-glass-hover)]">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-navy text-sm">{note.title}</h3>
                      <span className="glass inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs text-navy/60">
                        {note.tag}
                      </span>
                    </div>
                    <p className="text-navy/60 text-sm leading-relaxed whitespace-pre-line">{note.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}