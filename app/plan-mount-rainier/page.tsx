import type { Metadata } from "next";
import { SitePage } from "../site";

export const metadata: Metadata = { title: "Plan Mount Rainier" };
export default function Page() { return <SitePage page="plan" prefix=".." />; }
