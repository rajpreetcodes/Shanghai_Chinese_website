import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-brand-green-900 px-6 text-center text-brand-cream-50">
      <p className="font-chinese text-6xl font-bold text-brand-gold">404</p>
      <h1 className="mt-6 font-display text-5xl md:text-6xl">Wrong turn</h1>
      <p className="mt-4 max-w-md text-brand-cream-50/70">
        The dish you're looking for isn't on this menu. Let's get you back to something delicious.
      </p>
      <Link href="/" className="btn-primary mt-8">Back to Home</Link>
    </section>
  );
}
