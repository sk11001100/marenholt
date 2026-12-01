import { ceo, teams } from "@/data/company";
import { Photo } from "./photo";
import { LeaderPicker, TeamPicker } from "./pickers";
import { Frame } from "./ui";

const teamTone = (group: string) => (group === "Workshop" ? "oak" : "smoked");

/** Prepares the photos on the server, where they are found, for the interactive team list. */
export function TeamList() {
  return (
    <TeamPicker
      photos={teams.map((team) => <Photo key={team.slug} image={team.image} alt={team.name} tone={teamTone(team.group)} sizes="(min-width: 1024px) 40vw, 1px" />)}
      thumbs={teams.map((team) => <Photo key={team.slug} image={team.image} alt="" tone={teamTone(team.group)} sizes="96px" />)}
    />
  );
}

const people = [{ image: ceo.image, name: ceo.name }, ...teams.map((team) => ({ image: team.lead.image, name: team.lead.name }))];

export function LeaderList() {
  return (
    <LeaderPicker
      portraits={people.map((person) => <Photo key={person.name} image={person.image} alt={person.name} tone="smoked" sizes="(min-width: 1024px) 34vw, 1px" />)}
      cards={people.map((person) => <Frame key={person.name} image={person.image} alt={person.name} tone="smoked" ratio="2 / 3" sizes="(min-width: 768px) 33vw, 50vw" />)}
    />
  );
}
