import type { Metadata } from "next";
import { SitePage } from "./site";

export const metadata: Metadata = {
  title: "Alexander's Lodge at Mt. Rainier — Private Website Concept",
  description: "A private, independent website concept for Alexander's Lodge at Mt. Rainier.",
};

export default function HomePage() {
  return <SitePage page="home" prefix="." />;
}
