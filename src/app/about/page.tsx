import type { Metadata } from "next";
import { PhotoBand } from "@/components/Photos";
import { Reveal } from "@/components/Reveal";
import { JoinCTA } from "@/components/Sections";
import { PageHeader, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "Stanford BIOME is a student-run organization at Stanford: a student incubator program with a lab to build in, plus fireside chats, panels, and recruiting events.",
};

const principles = [
  {
    title: "Student-run",
    body: "BIOME is organized by Stanford students for Stanford students. The executive board plans and runs every track and event.",
  },
  {
    title: "Build first",
    body: "A pitch deck is where an idea starts. BIOME gives biotech and healthtech teams a lab to build the product itself.",
  },
  {
    title: "Interdisciplinary by default",
    body: "Biotech needs engineers, scientists, clinicians, and operators at the same table. Our members come from across Stanford.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About"
        title={
          <>
            Student-run biotech <em>at Stanford.</em>
          </>
        }
        lede="Stanford BIOME is a student-run organization at Stanford. We run a student incubator program that gives biotech and healthtech teams a lab to build beyond a pitch deck, alongside fireside chats, panels, and recruiting events that connect bioengineering students with the people working in the field."
      />

      <section className="wrap grid gap-12 py-24 sm:py-32 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-glow">01</span>
            <span className="h-px w-8 bg-line-2" />
            Why we exist
          </p>
        </Reveal>
        <Reveal delay={0.08} className="space-y-8">
          <p className="display text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.1]">
            Stanford students learn the science in class. The industry around it is harder to
            reach.
          </p>
          <div className="space-y-5 text-lg leading-relaxed text-mute">
            <p>
              How a biotech company gets started, what working in the industry looks like, and who
              is hiring are things you learn from people, and those conversations are hard to
              find as a student.
            </p>
            <p>
              BIOME is run by students to make them easier to find. Shark Tank, our student
              incubator program, gives a cohort of biotech and healthtech teams a lab to build
              their product beyond a pitch deck. The Workshop Track teaches the hands-on lab
              skills behind that work. Fireside
              chats, panels, and recruiting events bring founders, industry leaders, and
              researchers to campus to meet bioengineering students in small groups.
            </p>
            <p>
              BIOME began as the Biological Interdisciplinary Open Maker Environment, a community
              for people who wanted to build with biology. Today it is a home for
              bio-entrepreneurship among Stanford students.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="wrap">
        <PhotoBand wide="meeting" tall={["fair", "prototype"]} />
      </section>

      <section className="wrap py-24 sm:py-32">
        <Reveal>
          <SectionHeading
            index="02"
            label="Principles"
            title={
              <>
                How we <em>operate.</em>
              </>
            }
          />
        </Reveal>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.title} className="bg-ink">
              <Reveal delay={i * 0.08} className="flex h-full min-h-72 flex-col p-8">
                <span className="font-mono text-xs text-glow">0{i + 1}</span>
                <h3 className="display mt-auto pt-12 text-4xl">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-mute">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <JoinCTA />
    </>
  );
}
