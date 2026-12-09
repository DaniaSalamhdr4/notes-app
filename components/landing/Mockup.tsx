export default function Mockup() {
  const fakeNotes = [
    { id: 1, title: "Meeting Notes", content: "Q4 planning discussion\n• Budget review\n• Team hiring\n• Launch timeline", color: "bg-sky/10 border-sky/30", rotate: "-2deg" },
    { id: 2, title: "Project Ideas", content: "Side project brainstorming\n• Note-taking app\n• Habit tracker\n• Recipe organizer", color: "bg-aqua/10 border-aqua/30", rotate: "1deg", delay: "0.5s" },
    { id: 3, title: "Shopping List", content: "Groceries for the week\n☐ Milk & eggs\n☐ Fresh vegetables\n☐ Coffee beans", color: "bg-navy/5 border-navy/10", rotate: "-1deg", delay: "1s" },
    { id: 4, title: "Book Recommendations", content: "To read this year\n• Atomic Habits\n• Deep Work\n• The Pragmatic Programmer", color: "bg-sky/10 border-sky/30", rotate: "2deg", delay: "1.5s" },
  ];

  return (
    <section id="mockup" className="relative py-16 sm:py-24 lg:py-32" aria-label="App preview">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-md mx-auto">
          <div className="relative bg-white rounded-2xl shadow-[var(--shadow-card)] border border-sky/20 p-4 sm:p-6 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-400" aria-hidden="true" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" aria-hidden="true" />
              <div className="w-3 h-3 rounded-full bg-green-400" aria-hidden="true" />
            </div>
            <div className="space-y-3">
              {fakeNotes.map((note, index) => (
                <div
                  key={note.id}
                  className={`${note.color} rounded-xl p-4 transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1`}
                  style={{
                    transform: `rotate(${note.rotate})`,
                    animationDelay: note.delay || "0s",
                  }}
                >
                  <h3 className="font-semibold text-navy text-sm mb-1">{note.title}</h3>
                  <p className="text-navy/60 text-sm leading-relaxed whitespace-pre-line">{note.content}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-sky/20 rounded-full blur-2xl animate-float" style={{ animationDelay: "0.5s" }} aria-hidden="true" />
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-aqua/20 rounded-full blur-2xl animate-float" style={{ animationDelay: "1.5s" }} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}