import Link from "next/link";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="bg-navy text-white">
      <div className="max-w-3xl mx-auto px-4 py-16 md:py-24 text-center">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
          Did your HVAC service call
          <br />
          <span className="text-amber">go wrong?</span>
        </h1>
        <p className="text-lg md:text-xl text-white/80 max-w-xl mx-auto mb-8 leading-relaxed">
          CallRight helps you document what happened, spot what doesn&apos;t add up, and know what questions to ask.
        </p>
        <Link href="/assess">
          <Button variant="secondary" size="lg">
            Start Free Assessment
          </Button>
        </Link>
        <p className="text-white/40 text-sm mt-4">Free. No signup. Takes 5 minutes.</p>
      </div>
    </section>
  );
}
