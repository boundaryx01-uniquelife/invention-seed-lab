import type { Metadata } from "next";
import KeyFlow from "./KeyFlow";

export const metadata: Metadata = { title: "생각 열쇠" };

export default function KeysPage() {
  return <KeyFlow />;
}
