import { Link } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">
      <h1 className="mb-4 font-serif text-5xl text-brown">We can't find that page</h1>
      <p className="mb-10 max-w-sm text-sm/relaxed text-muted">The link may be old or mistyped. Search from the home page, or browse the destinations.</p>
      <Link to="/" className="rounded-full bg-brown px-8 py-3 text-sm text-white transition-colors hover:bg-gold">Back to home</Link>
    </section>
  );
}
