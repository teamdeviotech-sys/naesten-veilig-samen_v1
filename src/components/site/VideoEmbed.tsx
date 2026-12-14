import { Play } from "lucide-react";
import { useState } from "react";

/** YouTube video that only contacts YouTube after the visitor chooses to play it. */
export function VideoEmbed({ id, title, language }: { id: string; title: string; language: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-soft">
      <div className="relative aspect-video bg-forest">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-4 text-ivory"
          >
            <span className="flex size-20 items-center justify-center rounded-full bg-gold text-charcoal transition-transform duration-300 group-hover:scale-110">
              <Play aria-hidden="true" className="ml-1 size-8 fill-current" />
            </span>
            <span className="font-display text-lg font-bold">Video afspelen: {language}</span>
          </button>
        )}
      </div>
      <div className="p-6">
        <h2 className="text-xl font-bold text-forest">{language}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {title}. De video wordt geladen via YouTube zodra je op afspelen klikt.
        </p>
      </div>
    </div>
  );
}
