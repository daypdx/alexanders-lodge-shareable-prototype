import type { Metadata } from "next";
import { SitePage } from "../site";

export const metadata: Metadata = { title: "Lodge & Grounds" };
export default function Page() { return <SitePage page="grounds" prefix=".." />; }
