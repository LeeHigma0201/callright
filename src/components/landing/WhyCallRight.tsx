import Link from "next/link";
import Button from "../ui/Button";

export default function WhyCallRight() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-navy text-center mb-6">
          Why CallRight?
        </h2>
        <div className="max-w-xl mx-auto space-y-6 text-center">
          <p className="text-muted leading-relaxed text-lg">
            Most homeowners don&apos;t know what questions to ask after a bad service call. HVAC companies know this.
          </p>
          <p className="text-muted leading-relaxed">
            CallRight levels the playing field — not with accusations, but with the right questions. We connect the dots between what was diagnosed, what was done, and what failed.
          </p>
          <p className="text-muted leading-relaxed">
            Built by a Master Electrician who got tired of seeing homeowners pay twice for problems that should have been fixed the first time.
          </p>
          <div className="pt-4">
            <Link href="/assess">
              <Button variant="primary" size="lg">
                Start Your Assessment
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
