import type { Metadata } from "next";
import { Photo } from "@/components/Photos";
import { Reveal } from "@/components/Reveal";
import {
  Faq,
  JoinCTA,
  SharkTank,
  SpeakerSeries,
  Speakers,
  SuggestTrack,
  TrackTimeline,
  WorkshopTrack,
} from "@/components/Sections";
import { PageHeader, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Tracks",
  description: "BIOME's two tracks: Shark Tank, our student incubator program, and the Workshop Track, plus the Speaker Series.",
};

export default function TracksPage() {
  return (
    <>
      <PageHeader
        label="Tracks"
        title={
          <>
            Two tracks <em>for student builders.</em>
          </>
        }
        lede="Shark Tank is our student incubator program, where teams get a lab to build beyond a pitch deck. The Workshop Track teaches the hands-on lab skills behind it. Both are run by students, for students."
      />

      <section className="wrap py-24 sm:py-32">
        <Reveal>
          <SharkTank />
        </Reveal>
        <Reveal className="mt-20">
          <SectionHeading
            label="How Shark Tank works"
            title={
              <>
                Four phases. <em>One cohort.</em>
              </>
            }
            lede="Each phase ends with a concrete milestone, so every team knows exactly what it has to prove next."
          />
        </Reveal>
        <div className="mt-12">
          <TrackTimeline />
        </div>
      </section>

      <section className="wrap space-y-6 pb-24 sm:pb-32">
        <Reveal>
          <WorkshopTrack />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          <Reveal>
            <Photo name="lab" sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" />
          </Reveal>
          <Reveal delay={0.08}>
            <Photo name="prototype" sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" position="object-[50%_35%]" />
          </Reveal>
        </div>
      </section>

      <section className="wrap space-y-6 pb-24 sm:pb-32">
        <Reveal>
          <SpeakerSeries />
        </Reveal>
        <Reveal>
          <SuggestTrack />
        </Reveal>
      </section>

      <Speakers />

      <section className="wrap pb-24 sm:pb-32">
        <Faq />
      </section>

      <JoinCTA />
    </>
  );
}
