import type { Metadata } from "next";
import { Calendar } from "@/components/Calendar";
import { Reveal } from "@/components/Reveal";
import { JoinCTA, StartupsBand } from "@/components/Sections";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Events",
  description: "The Stanford BIOME calendar: fireside chats, panels, recruiting events, workshops, and Shark Tank.",
};

export default function EventsPage() {
  return (
    <>
      <PageHeader
        label="Events"
        title={
          <>
            On the <em>calendar.</em>
          </>
        }
        lede="Fireside chats, panels, recruiting events, workshops, and pitch nights. The winter quarter schedule is being set now."
      />
      <section className="wrap py-20 sm:py-28">
        <Reveal>
          <Calendar />
        </Reveal>
        <Reveal className="mt-6">
          <StartupsBand />
        </Reveal>
      </section>
      <JoinCTA />
    </>
  );
}
