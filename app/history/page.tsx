import type { Metadata } from "next";
import { SitePage } from "../site";

export const metadata: Metadata = { title: "History" };
export default function Page() { return <SitePage page="history" prefix=".." />; }
