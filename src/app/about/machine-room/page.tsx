import type { Metadata } from "next";
import { Arrow, Label, PageHero } from "@/components/ui";
import { machineRoom, teams } from "@/data/company";

export const metadata: Metadata = { title: "Machine room", description: "How we use five-axis CNC, wood scanning and digital design." };

export default function MachineRoomPage() {
  const team = teams.find((entry) => entry.slug === "cnc-machines")!;
  return (
    <>
      <PageHero label="Machine room" title="Precision, not shortcuts." intro="A wave that crosses four doors without a break can't be drawn by hand 400 times. So our Collection and Contract furniture is carved by machine, and finished by the people who taught the machine what good looks like." image="process/cnc-machine-carving" alt="A five-axis CNC machine carving a door" tone="smoked" />
      <section className="px-5 pb-14 md:px-10 md:pb-20">
        <dl className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {machineRoom.map((item) => (
            <div key={item.title} data-reveal="lift" className="border-t border-current/30 pt-4">
              <dd className="font-serif text-6xl">{item.number}</dd>
              <dt className="mt-3 font-medium">{item.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed opacity-75">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="grid items-center gap-10 bg-moss px-5 pt-14 pb-40 text-paper md:grid-cols-2 md:px-10 md:pt-20 md:pb-48">
        <div>
          <Label className="mb-5 opacity-70">One exception</Label>
          <p className="max-w-[16ch] font-display text-[clamp(1.92rem,4.5vw,4.13rem)] leading-none">The Atelier door stays shut.</p>
        </div>
        <div>
          <p className="max-w-[46ch] text-lg leading-relaxed">No machine has ever touched an Atelier piece. Our most expensive furniture is made the oldest way we know, with hand tools, fifty metres from the machines.</p>
          <Arrow href="/atelier" className="mt-6">
            Enter the Atelier
          </Arrow>
          <Arrow href={`/about/teams/${team.slug}`} className="mt-6 ml-0 flex">
            Meet the CNC team
          </Arrow>
          <Arrow href="/workshops/machine-hall" className="mt-6 ml-0 flex">
            Visit the machine hall
          </Arrow>
        </div>
      </section>
    </>
  );
}
