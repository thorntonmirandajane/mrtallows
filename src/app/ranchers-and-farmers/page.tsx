import type { Metadata } from "next";
import PeoplePage from "@/components/PeoplePage";
import { ranchers } from "@/content/site";

export const metadata: Metadata = {
  title: "Ranchers & Farmers",
  description: "Meet the ranchers and farmers behind Mr. Tallows, including Lakota buffalo rancher Virgil Two Eagle, Sr. and Lucille Contreras, founder of the Texas Tribal Buffalo Project.",
};

export default function RanchersAndFarmers() {
  return <PeoplePage group={ranchers} current="/ranchers-and-farmers" />;
}
