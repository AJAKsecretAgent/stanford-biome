import { Calendar } from "@/components/Calendar";
import { HeroCanvas } from "@/components/HeroCanvas";
import { PhotoBand } from "@/components/Photos";
import { Reveal } from "@/components/Reveal";
import {
  Faq,
  JoinCTA,
  Pillars,
  SharkTank,
  SpeakerSeries,
  Speakers,
  StartupsBand,
  SuggestTrack,
  TrackTimeline,
  Updates,
  WorkshopTrack,
} from "@/components/Sections";
import { Team } from "@/components/Team";
import { ButtonLink, SectionHeading, TextLink } from "@/components/ui";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        <HeroCanvas />
        {/* Scrims keep the headline legible over the brightest part of the shader. */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/35 to-transparent" />
        <div aria-hidden className="absolute inset-0 bg-ink/40 sm:hidden" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink to-transparent" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/70 to-transparent" />

        <div className="wrap relative pb-16 pt-36 sm:pb-24">
          <h1 className="display max-w-5xl text-[clamp(3.25rem,9.5vw,8.75rem)] leading-[0.92]">
            Where Stanford students <em>meet biotech.</em>
          </h1>
          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-lg leading-relaxed text-bone/85 sm:text-xl">{site.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={site.joinUrl} className="!px-8 !py-4 !text-base">
                Join Us Today
              </ButtonLink>
              <ButtonLink href="/tracks" variant="ghost" arrow={false} className="!px-8 !py-4 !text-base backdrop-blur-sm">
                Explore the tracks
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Who we are ---------- */}
      <section id="thesis" className="wrap grid scroll-mt-20 gap-10 py-24 sm:py-36 lg:grid-cols-[1fr_2.2fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-glow">01</span>
            <span className="h-px w-8 bg-line-2" />
            Who we are
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="display text-[clamp(2rem,4.4vw,4rem)] leading-[1.05]">
            A student-run organization for Stanford students who want to{" "}
            <em>build and work in biotech.</em>
          </p>
          <div className="mt-10 grid gap-6 text-lg leading-relaxed text-mute md:grid-cols-2 md:gap-10">
            <p>
              Biotech is hard to see from a classroom. The people who start companies, lead
              research programs, and hire new graduates are rarely in the same room as the
              students who want to join them.
            </p>
            <p>
              BIOME brings them together. Our student incubator program gives biotech and
              healthtech teams a lab to build their product beyond a pitch deck. Alongside it,
              fireside chats, panels, and recruiting events let bioengineering students talk
              directly with founders, industry leaders, and researchers.
            </p>
          </div>
          <div className="mt-10">
            <TextLink href="/about">About BIOME</TextLink>
          </div>
        </Reveal>
      </section>

      <section className="wrap pb-24 sm:pb-36">
        <PhotoBand wide="lab" tall={["fair", "prototype"]} />
      </section>

      {/* ---------- What you get ---------- */}
      <section id="what-you-get" className="wrap scroll-mt-28 pb-24 sm:pb-36">
        <Reveal>
          <SectionHeading
            index="02"
            label="What we do"
            title={
              <>
                Three ways <em>to take part.</em>
              </>
            }
          />
        </Reveal>
        <div className="mt-14">
          <Pillars />
        </div>
      </section>

      {/* ---------- Tracks ---------- */}
      <section className="wrap pb-24 sm:pb-36">
        <Reveal>
          <SectionHeading
            index="03"
            label="Tracks"
            title={
              <>
                Two tracks <em>for student builders.</em>
              </>
            }
            lede="A student incubator program with a lab to build in, and a hands-on workshop series, with a speaker series alongside."
            action={<TextLink href="/tracks">Track details</TextLink>}
          />
        </Reveal>
        <div className="mt-14 space-y-6">
          <Reveal>
            <SharkTank />
          </Reveal>
          <TrackTimeline />
          <Reveal>
            <WorkshopTrack />
          </Reveal>
          <Reveal>
            <SpeakerSeries />
          </Reveal>
          <Reveal>
            <SuggestTrack />
          </Reveal>
        </div>
      </section>

      {/* ---------- Email updates ---------- */}
      <Updates />

      <div className="pt-24 sm:pt-36">
        <Speakers />
      </div>

      {/* ---------- For startups ---------- */}
      <section className="wrap pb-24 sm:pb-36">
        <Reveal>
          <StartupsBand />
        </Reveal>
      </section>

      {/* ---------- Calendar ---------- */}
      <section className="wrap pb-24 sm:pb-36">
        <Reveal>
          <SectionHeading
            index="04"
            label="Calendar"
            title={
              <>
                What&rsquo;s <em>happening</em> at BIOME.
              </>
            }
            action={<TextLink href="/events">Full calendar</TextLink>}
          />
        </Reveal>
        <Reveal className="mt-14">
          <Calendar />
        </Reveal>
      </section>

      {/* ---------- Team ---------- */}
      <section className="wrap pb-24 sm:pb-36">
        <Reveal>
          <SectionHeading
            index="05"
            label="Leadership"
            title={
              <>
                The people <em>behind</em> BIOME.
              </>
            }
          />
        </Reveal>
        <div className="mt-14">
          <Team />
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="wrap scroll-mt-28 pb-24 sm:pb-36">
        <Faq />
      </section>

      <JoinCTA />
    </>
  );
}
