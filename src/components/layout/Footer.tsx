export default function Footer() {
  return (
    <footer className="bg-navy text-white/70 no-print mt-auto">
      <div className="max-w-3xl mx-auto px-4 py-8 text-center text-sm space-y-3">
        <p className="text-white/50">
          A{" "}
          <a
            href="https://evchargeright.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber hover:text-amber-light transition-colors"
          >
            RightSuite
          </a>{" "}
          Product
        </p>
        <p>
          Also try{" "}
          <a
            href="https://evchargeright.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber hover:text-amber-light transition-colors underline underline-offset-2"
          >
            ChargeRight
          </a>{" "}
          — find out if you really need a panel upgrade for your EV charger
        </p>
        <p className="text-white/40 text-xs">
          CallRight does not provide legal advice, diagnoses, or accusations. Information is for documentation purposes only.
        </p>
      </div>
    </footer>
  );
}
