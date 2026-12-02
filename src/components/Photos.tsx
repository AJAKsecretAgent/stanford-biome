import Image, { type StaticImageData } from "next/image";
import fair from "../../public/images/activities-fair.jpg";
import lab from "../../public/images/lab.jpg";
import meeting from "../../public/images/meeting.jpg";
import prototype from "../../public/images/prototype.jpg";
import { Reveal } from "./Reveal";

/**
 * Club photos. Files live in public/images/. To swap one, replace the file
 * (same name) or add an import above and a new entry here.
 */
export const photos = {
  lab: {
    src: lab,
    alt: "BIOME members in lab coats working at the bench in a Stanford teaching lab",
  },
  meeting: {
    src: meeting,
    alt: "Students talking in small groups around tables at a BIOME meeting",
  },
  fair: {
    src: fair,
    alt: "Two BIOME members at the club's activities fair table, beside a hand-painted signpost reading Makerspace, Bioengineering, and Join BIOME",
  },
  prototype: {
    src: prototype,
    alt: "A hand holding a 3D-printed medical device prototype fitted with tubing and wiring",
  },
} satisfies Record<string, { src: StaticImageData; alt: string }>;

export type PhotoKey = keyof typeof photos;

/** One framed photo, toned to sit in the dark layout; full colour on hover. */
export function Photo({
  name,
  sizes,
  className = "",
  position = "object-center",
}: {
  name: PhotoKey;
  sizes: string;
  className?: string;
  position?: string;
}) {
  const p = photos[name];
  return (
    <figure className={`group relative overflow-hidden rounded-2xl border border-line bg-ink-2 ${className}`}>
      <Image
        src={p.src}
        alt={p.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        className={`object-cover ${position} grayscale-[.6] contrast-[1.05] transition duration-700 ease-out-soft group-hover:scale-[1.03] group-hover:grayscale-0`}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-700 group-hover:opacity-40"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,9,14,.12), rgba(6,9,14,0) 40%, rgba(6,9,14,.55)), radial-gradient(90% 70% at 85% 110%, rgba(61,255,168,.14), transparent 60%)",
        }}
      />
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-transparent transition duration-500 group-hover:ring-glow/40" />
    </figure>
  );
}

/** A row of three: one landscape photo and two portraits, equal height on desktop. */
export function PhotoBand({ wide, tall }: { wide: PhotoKey; tall: [PhotoKey, PhotoKey] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      <Reveal className="col-span-2">
        <Photo name={wide} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3]" />
      </Reveal>
      {tall.map((name, i) => (
        <Reveal key={name} delay={0.08 * (i + 1)} className="h-full">
          <Photo
            name={name}
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="aspect-[3/4] lg:aspect-auto lg:h-full"
          />
        </Reveal>
      ))}
    </div>
  );
}
