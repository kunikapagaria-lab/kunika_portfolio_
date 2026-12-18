import { usePortfolioData } from "../context/PortfolioDataContext";

export default function Testimonials() {
  const { testimonials } = usePortfolioData();
  if (testimonials.length === 0) return null;

  return (
    <div className="max-w-[1100px] mx-auto px-6 md:px-10 pb-16 md:pb-24">
      <span className="panel-label">kind words</span>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
        {testimonials.map((t, i) => (
          <figure key={i} className="panel p-6 flex flex-col justify-between gap-4">
            <blockquote className="text-sm md:text-base leading-relaxed">“{t.quote}”</blockquote>
            <figcaption className="text-xs uppercase tracking-widest">
              <span className="font-bold">{t.author}</span>
              {t.role && <span className="text-muted"> — {t.role}</span>}
              {t.projectTitle && <span className="text-muted"> · {t.projectTitle}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
