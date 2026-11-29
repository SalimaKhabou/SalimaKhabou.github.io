import { useRef, useState } from "react";
import { Briefcase, ChevronLeft, ChevronRight, ImageOff, Users } from "lucide-react";
import { activities } from "../data/certifications";

function Slide({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full flex-shrink-0 snap-center overflow-hidden bg-surface-overlay">
      {failed ? (
        <div className="flex h-full w-full items-center justify-center text-content-tertiary">
          <ImageOff size={28} />
        </div>
      ) : (
        <>
          {/* Blurred backdrop: fills the empty margins */}
          <img
            src={src}
            alt=""
            aria-hidden
            loading="lazy"
            draggable={false}
            className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-2xl"
          />
          {/* Full photo, never cropped */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            draggable={false}
            onError={() => setFailed(true)}
            className="relative h-full w-full object-contain"
          />
        </>
      )}
    </div>
  );
}

function PhotoCarousel({ photos, label }: { photos: string[]; label: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const next = Math.max(0, Math.min(photos.length - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") goTo(index - 1);
    if (e.key === "ArrowRight") goTo(index + 1);
  };

  const many = photos.length > 1;

  return (
    <div
      className="group relative border-b border-edge"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${label} photos`}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((src, i) => (
          <Slide key={src} src={src} alt={`${label} — photo ${i + 1}`} />
        ))}
      </div>

      {many && (
        <>
          <button
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-100 backdrop-blur-sm transition disabled:pointer-events-none disabled:opacity-0 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => goTo(index + 1)}
            disabled={index === photos.length - 1}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-100 backdrop-blur-sm transition disabled:pointer-events-none disabled:opacity-0 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
          >
            <ChevronRight size={18} />
          </button>

          <span className="absolute right-3 top-3 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
            {index + 1} / {photos.length}
          </span>

          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to photo ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function Leadership() {
  return (
    <section id="leadership" className="section-shell py-16 sm:py-24">
      <div className="mb-12 max-w-xl">
        <p className="kicker">Leadership & Activities</p>
        <h2 className="h2 mt-3">Building things beyond code.</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {activities.map((a, i) => {
          const Icon = i === 0 ? Users : Briefcase;
          return (
            <article key={a.organization} className="card flex flex-col overflow-hidden">
              {a.photos && a.photos.length > 0 && (
                <PhotoCarousel photos={a.photos} label={a.organization} />
              )}

              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-signal-violet/15 text-signal-violet">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-content-primary">{a.role}</h3>
                    <p className="text-sm text-content-secondary">
                      {a.organization} · {a.period}
                    </p>
                  </div>
                </div>

                <p className="mt-5 flex-1 text-[15px] leading-relaxed text-content-secondary">
                  {a.description}
                </p>

                {a.stat && (
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-display text-4xl text-signal-teal">{a.stat.value}</span>
                    <span className="text-sm text-content-secondary">{a.stat.label}</span>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-2">
                  {a.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}