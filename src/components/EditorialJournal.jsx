import React from "react";
import { JOURNAL_STORIES } from "../data/journal";
import { BookOpen, ArrowUpRight } from "lucide-react";

export default function EditorialJournal() {
  return (
    <section className="bg-canvas-base border-t border-line-hairline py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-accent-primary mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>The PAWHAUS Gazette</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-ink-primary tracking-tight">
              The Modern Companion Journal
            </h2>
            <p className="mt-2 text-sm text-ink-muted max-w-xl">
              Anatomy studies, interior styling guides, and veterinary orthopedic science for the discerning pet owner.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {JOURNAL_STORIES.map((story) => (
            <article
              key={story.id}
              className="group bg-canvas-surface/60 border border-line-hairline rounded-3xl overflow-hidden shadow-warm-sm hover:shadow-warm-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-canvas-card">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted mb-2">
                    <span className="text-accent-primary font-bold uppercase">{story.category}</span>
                    <span>{story.readTime}</span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-ink-primary group-hover:text-accent-primary transition-colors leading-snug">
                    {story.title}
                  </h3>

                  <p className="mt-3 text-xs text-ink-muted leading-relaxed">
                    {story.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-line-hairline flex items-center justify-between text-xs font-semibold text-ink-primary">
                <span>By {story.author}</span>
                <ArrowUpRight className="w-4 h-4 text-accent-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
