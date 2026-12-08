import type { Metadata } from "next";
import PeoplePage from "@/components/PeoplePage";
import { people } from "@/content/site";

export const metadata: Metadata = {
  title: "The People",
  description: "Meet the founders and owners behind Mr. Tallows: co-founder Shon Foster, co-owner Dr. Paul Saladino, co-founder Ceadda Conover and co-CEO Lisa Reneau.",
};

export default function ThePeople() {
  return <PeoplePage group={people} current="/the-people" />;
}
