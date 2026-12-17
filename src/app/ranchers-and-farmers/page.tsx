import type { Metadata } from "next";
import PeoplePage from "@/components/PeoplePage";
import { ranchers } from "@/content/site";

export const metadata: Metadata = {
  title: "Ranchers & Farmers",
  description: "Meet the ranchers and farmers behind Mr. Tallows: buffalo ranchers Virgil Two Eagle, Sr. and Lucille Contreras, organic dairy farmer Albert Straus and Force of Nature, the regenerative beef in our burgers.",
};

export default function RanchersAndFarmers() {
  return <PeoplePage group={ranchers} current="/ranchers-and-farmers" />;
}
