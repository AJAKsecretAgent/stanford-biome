import type { Metadata } from "next";
import { HostEvent } from "@/components/Sections";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "For Startups",
  description:
    "Host a fireside chat, recruiting session, or small-group discussion with Stanford bioengineering students through Stanford BIOME.",
};

export default function StartupsPage() {
  return (
    <>
      <PageHeader
        label="For startups"
        title={
          <>
            Meet Stanford bioengineering students <em>in a small room.</em>
          </>
        }
        lede="Stanford BIOME is a student-run organization. Each quarter we host biotech founders and teams for fireside chats, recruiting sessions, and small-group discussions with our members."
      />
      <section className="wrap py-20 sm:py-28">
        <HostEvent />
      </section>
    </>
  );
}
