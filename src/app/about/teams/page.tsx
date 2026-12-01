import type { Metadata } from "next";
import { TeamList } from "@/components/people-lists";
import { PageHeading } from "@/components/ui";
import { teams, totalPeople } from "@/data/company";

export const metadata: Metadata = { title: "Teams", description: `${totalPeople} people in ${teams.length} specialist teams.` };

export default function TeamsPage() {
  return (
    <>
      <PageHeading label="Teams" title={`${totalPeople} people, ten teams.`} intro="Each line is as long as the team is large. In the workshop, experience is what counts. In the office, you'll find young specialists who have already led serious work." />
      <section className="px-5 pb-36 md:px-10 md:pb-44">
        <TeamList />
      </section>
    </>
  );
}
