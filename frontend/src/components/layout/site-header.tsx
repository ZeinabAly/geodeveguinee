import Link from 'next/link';
import { Mountain } from 'lucide-react';
import { env } from '@/config/env';

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
          <Mountain className="h-6 w-6 text-blue-600" aria-hidden="true" />
          <span>{env.appName}</span>
        </Link>
        <nav aria-label="Navigation principale" className="flex items-center gap-6 text-sm">
          <Link href="#services" className="text-slate-600 hover:text-slate-900">
            Services
          </Link>
          <Link href="#contact" className="text-slate-600 hover:text-slate-900">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
