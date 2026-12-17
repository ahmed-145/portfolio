import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page Not Found · Ahmed Mahmoud Abbas",
};

export default function NotFound() {
  return <main className="document"><p className="label">404</p><h1>Page not found</h1>
    <nav><Link href="/">Back to home</Link><Link href="/#contact">Contact</Link></nav></main>;
}
