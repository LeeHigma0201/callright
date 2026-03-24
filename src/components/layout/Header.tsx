import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-navy text-white no-print">
      <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-navy" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-xl font-bold">CallRight</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/assess" className="text-sm text-white/80 hover:text-white transition-colors">
            Start Assessment
          </Link>
        </nav>
      </div>
    </header>
  );
}
