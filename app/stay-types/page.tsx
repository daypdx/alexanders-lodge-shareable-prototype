import type { Metadata } from "next";
import { SitePage } from "../site";

export const metadata: Metadata = { title: "Stay Types" };
export default function Page() { return <SitePage page="stay" prefix=".." />; }
