import type { Metadata } from "next";
import TranslateClient from "./TranslateClient";

export const metadata: Metadata = {
  title: "Translate — WeWrite",
  description:
    "Submit your translation request online. Upload documents, receive a quote, and pay securely — all in one place.",
};

export default function TranslatePage() {
  return <TranslateClient />;
}
