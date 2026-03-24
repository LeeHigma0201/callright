const steps = [
  {
    number: "1",
    title: "Answer questions about your service call",
    description:
      "Walk through a guided interview designed by a master electrician. We ask the right questions in the right order.",
  },
  {
    number: "2",
    title: "We generate a timeline and flag potential issues",
    description:
      "Your answers are analyzed against industry standards. Patterns that don't add up are automatically flagged.",
  },
  {
    number: "3",
    title: "Get text message scripts to send your HVAC company",
    description:
      "Strategic, professional messages you can copy and send. Designed to get key facts confirmed in writing.",
  },
  {
    number: "4",
    title: "Keep everything documented",
    description:
      "Print your timeline or download it. If things escalate, you'll have a clear record of what happened.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-navy text-center mb-12">
          How It Works
        </h2>

        <div className="space-y-8">
          {steps.map((step) => (
            <div key={step.number} className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber text-navy font-bold text-lg flex items-center justify-center">
                {step.number}
              </div>
              <div>
                <h3 className="font-bold text-charcoal text-lg">{step.title}</h3>
                <p className="text-muted mt-1 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
