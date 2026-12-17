import type { Metadata } from "next";
import { NotFoundPage } from "@/components/not-found-page";

/**
 * Global 404 page. Next.js renders this file for any URL that does not match a
 * route, always with a 404 status code. It is wrapped by the root layout (so
 * Header/Footer and the theme apply); the body lives in a client component so
 * it can use the language hook.
 */
export const metadata: Metadata = {
  title: "404 - Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundPage />;
}
