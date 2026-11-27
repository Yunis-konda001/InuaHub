import Reveal from '../ui/Reveal';
import { APPLICATION_TUTORIALS } from '../../config/tutorials';
import { SectionHeading } from './common';

function YoutubeEmbed({ id, title }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-night shadow-[0_24px_50px_-28px_rgba(7,41,77,0.55)]">
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}

export default function ApplicationTutorials() {
  if (!APPLICATION_TUTORIALS.length) return null;
  return (
    <section id="tutorials" className="scroll-mt-16 bg-paper border-y border-line py-16 md:py-24">
      <div className="max-w-[960px] mx-auto px-5">
        <Reveal>
          <SectionHeading
            label="Application help"
            title="Watch how to apply"
            intro="Full walkthrough videos for programmes Kakuma students use. More tutorials will be added here."
            align="center"
          />
        </Reveal>
        <ul className="mt-10 space-y-10">
          {APPLICATION_TUTORIALS.map((t) => (
            <Reveal as="li" key={t.id}>
              <p className="mb-3 text-center sm:text-left">
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-soft">{t.org}</span>
                <span className="mt-1 block font-display text-lg sm:text-xl font-bold text-brand tracking-[-0.02em]">{t.title}</span>
              </p>
              <YoutubeEmbed id={t.youtubeId} title={t.title} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ScholarshipTutorial({ scholarship }) {
  const t = APPLICATION_TUTORIALS.find((x) => x.match(scholarship));
  if (!t) return null;
  return (
    <section className="mt-8">
      <h3 className="font-semibold text-brand mb-3">Application tutorial</h3>
      <p className="text-sm text-ink-soft mb-3">Watch this walkthrough for {t.org} before you apply.</p>
      <YoutubeEmbed id={t.youtubeId} title={t.title} />
    </section>
  );
}
