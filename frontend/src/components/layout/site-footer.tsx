import { env } from '@/config/env';

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8 text-center text-sm text-slate-500">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {env.appName}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
