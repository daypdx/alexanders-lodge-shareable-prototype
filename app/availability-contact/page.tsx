import type { Metadata } from "next";
import { SitePage } from "../site";

export const metadata: Metadata = { title: "Availability & Contact" };
export default function Page() { return <SitePage page="contact" prefix=".." />; }
